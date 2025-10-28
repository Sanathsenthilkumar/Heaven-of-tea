//checking .env file
if(process.env.NODE_ENV !== 'production') {
    require('dotenv').config()
}

const express =  require('express')
const session = require("express-session")
const mongoose = require('mongoose')
const mongodbStore = require('connect-mongodb-session')(session)
const cors = require('cors') //security
const multer = require('multer') //handling multiple files
const path = require("path") // file path handling
const bcrypt = require('bcrypt');
const passport = require("passport");
const initializePassport = require("./passport-config")
const newUser = require('./database_models/UserSchema.js');
const Product = require('./database_models/ProductSchema.js');
const userDetails = require('./database_models/UserSchema.js');
const Order = require('./database_models/OrderSchema.js');
const Survey = require('./database_models/SurveySchema.js');
//passport and app initialization
initializePassport(
    passport, 
    async (email) => await newUser.findOne({ email: email }),
    async (id) => await newUser.findOne({ _id: id })
)

const app = express()
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Serve static files from the "uploads" folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


//database connection
mongoose.connect("mongodb://localhost:27017/HeavenOfTea")
        .then(() => {
            console.log("MongoDB connected successfully");
        })
        .catch((err) => {
            console.error("MongoDB connection error:", err);
            process.exit(1); 
        });

//storing session
const storeSession = new mongodbStore({
    uri: 'mongodb://localhost:27017/HeavenOfTea',
    collection: 'userSessions'
});
storeSession.on('error', function(error) {
    console.error('Session store error:', error);
});
app.use(express.urlencoded({ extended: false }));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: true,
    saveUninitialized: false,
    store: storeSession,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 30 * 3, // 3 months
        httpOnly: true
    }
}));

//initializing passport and storing session in passport
app.use(passport.initialize())
app.use(passport.session())   //stores authenticated session

//file storing
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/"); // Store files in 'uploads/' directory
    },
    filename: function (req, file, cb) { // name of files will be in the format of email id and current date-time-stamp
        const timestamp = Date.now();
        const ext = path.extname(file.originalname);
    
        let base = "file"; // fallback if nothing is found

        // if it's a product, use seller ID
        if (req.body.seller) {
            base = req.body.seller;
        } else if (req.body.email) {
            // if it's seller signup, use email
            base = req.body.email.replace(/[@.]/g, "_");
        }

        cb(null, `${base}_${timestamp}${ext}`);
    },
});
const upload = multer({ storage: storage })

//route protection
function checkAdmin(req,res,next) {
    console.log('Admin Authenticated:', req.session.isAuthenticated);
    if(req.session.isAuthenticated && req.session.role === 'admin'){
        return next();
    }
    res.status(403).json({message: "access denied: admin only"})
}

function checkSeller(req,res,next) {
    console.log('Seller Authenticated:', req.session.isAuthenticated);
    if(req.session.isAuthenticated && req.session.role === 'seller'){
        return next();
    }
    res.status(403).json({message: "access denied: seller only"})
}

//signup middleware
app.post('/BuyerSignup',async (req,res) => {
    const {username, email, password, role} = req.body;
    const hashedPWD = await bcrypt.hash(password, 10);
    const newBuyer = newUser({
        username,
        email,
        password: hashedPWD,
        role
    })
    await newBuyer.save();
    res.status(200).json("Buyer registered successfully");
})
app.post('/SellerSignup',upload.fields([{name: "sellerPhoto"}, {name: "sellerDocument"}]), async (req,res) => {
    const {username,email,password,businessName,businessAddress, role} = req.body;
    const sellerPhoto = req.files["sellerPhoto"]
    const sellerDocument = req.files["sellerDocument"]
    const hashedPWD = await bcrypt.hash(password, 10);
    if (!sellerPhoto || !sellerDocument) {
        return res.status(400).json({message : "Both Aadhaar image and seller photo are required" });
    }
    const newSeller = new newUser({
        username,
        email,
        password: hashedPWD,
        businessName,
        businessAddress,
        sellerPhoto : sellerPhoto[0].path,
        sellerDocument: sellerDocument[0].path,
        role
    });
    await newSeller.save();
    res.status(201).json({ message: "Seller registered successfully" });
})

//seller Dashboard middlewares
app.post('/addProducts', checkSeller, upload.fields([{name: "productPhoto"}]), async (req,res) => {
    const sellerId = req.session.userId;
    if (!sellerId) {
        return res.status(401).json({ message: "Session expired or invalid" });
    }
    const {productName, productPrice, productCount, addedAt } = req.body;
    const photo = req.files["productPhoto"]
    
    if(!photo || photo.length === 0){
        return res.status(400).json({ message: "product image required"});
    }
    const newProduct = new Product({
        productName, 
        productPrice,
        productCount : productCount || 0,
        productPhoto: photo[0].path,
        seller: sellerId,
        addedAt
    });
    await newProduct.save();
    res.status(201).json({ message: "product added successfully" });
});
app.post('/deleteProducts',checkSeller, async(req,res) =>{
    if (!req.session.isAuthenticated || req.session.role !== 'seller') {
        return res.status(403).send('You must be logged in as a seller to delete a product');
    }
    const {productName, confirmation} = req.body;
    if(confirmation  != 'Yes'){
        return res.status(400).send({message: 'product deletion need to be confirmed'})
    }
    try{
        const prod = await Product.findOne({ 
            productName: productName,
            seller: req.session.userId
        });

        if (!prod) {
            return res.status(404).send({ message: 'Product not found or unauthorized access' });
        }
        await Product.deleteOne({ _id:prod._id});
        res.status(200).send("Product deleted successfully");
    }catch (err) {
        res.status(400).send("Error occured while deleting product")
    }
})

//buyer dashbooard middleware
app.get('/getPreviousOrders', async (req, res) => { 
    if(req.session.isAuthenticated && req.session.role === 'buyer'){
        try{
            const buyerId = req.session.userId;
            const orders = await Order.find({buyerId: buyerId})
            res.status(200).json({orders});
        } catch(err){
            console.error("Error fetching previous orders:", err);
            res.status(500).json({ message: "Error fetching previous orders" });
        }
    }
});

//login middleware
app.post("/login",(req,res,next) => {
    passport.authenticate('local', (err,user,info) => {
        if(err) {
            return next(err);
        }
        if(!user){
            return res.status(401).json({ message: info.message });
        }
        req.logIn(user, (err) => {
            if(err){
                return next(err);
            }

            //sessions items
            req.session.isAuthenticated = true;
            req.session.userId = user._id;
            req.session.role = user.role;
            req.session.logInTime = Date.now();
            //res.json({ message: `Welcome ${user.role}!`, role: user.role });
            console.log('Session after login:', req.session); // Log session data
            console.log('Authenticated status:', req.isAuthenticated()); // Check Passport.js status
            if(user.role === 'admin'){
                console.log("user in session: ",req.session.role)
                return res.json({ message: 'welcome admin!' , role: 'admin'});
            } else if (user.role === 'seller'){
                console.log("user in session: ",req.session.role)
                return res.status(200).json({ message: 'welcome seller!' , role: 'seller'});
            } else if (user.role === 'buyer'){
                req.session.cart = [];
                console.log("user in session: ",req.session.role)
                return res.status(200).json({ message: 'welcome buyer!' , role: 'buyer'});
            }else{
                return res.status(400).json({ message: 'invalid role' });
            } 
        });
    })(req,res,next);
});

//survey middleware
app.post('/submitSurvey', async (req,res) => {
    const {name, age, email, hearAboutUs, drinkFrequency, importantFactors, purchased, feedback} = req.body;
    const newSurvey = new Survey({
        userId: req.session.userId,
        role: req.session.role,
        name,
        age, 
        email,
        hearAboutUs,
        drinkFrequency,
        importantFactors,
        purchased,
        feedback
    });
    await newSurvey.save();
    res.status(200).json({ message: "Survey submitted successfully" });
});
//admin dashboard middleware
app.get('/adminDashboardOverview', checkAdmin, async (req, res) => {
    try{
        const totalCustomers = await newUser.countDocuments({ role: 'buyer' });
        
        const totalSellers = await newUser.countDocuments({role:'seller'});

        const totalItemsSold = await Order.aggregate([
            { $unwind: "$products" },
            { $group: { _id: null, totalSold: { $sum: "$products.quantity" } } }
        ]);

        const totalSurveys = 0; //complete later

        const totalRevenue = await Order.aggregate([
            { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } }
        ]);

        // Today's revenue
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Start of the day
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1); // Start of the next day
        const todaysRevenue = await Order.aggregate([
            { $match: { orderDate: { $gte: today, $lt: tomorrow } } },
            { $group: { _id: null, todaysRevenue: { $sum: "$totalAmount" } } }
        ]);

        // Top seller (by revenue) with name
        const topSeller = await Order.aggregate([
            { $group: { _id: "$sellerId", totalRevenue: { $sum: "$totalAmount" } } },
            { $sort: { totalRevenue: -1 } },
            { $limit: 1 },
            {
                $lookup: {
                    from: "userdetails", // Correct collection name for users
                    localField: "_id",
                    foreignField: "_id",
                    as: "sellerDetails"
                }
            },
            { $unwind: "$sellerDetails" },
            { $project: { _id: 1, totalRevenue: 1, sellerName: "$sellerDetails.username" } }
        ]);

        const topSellingProduct = await Order.aggregate([
            { $unwind: "$products" },
            { $group: { _id: "$products.productId", totalSold: { $sum: "$products.quantity" } } },
            { $sort: { totalSold: -1 } },
            { $limit: 1 },
            {
                $lookup: {
                    from: "products", // Correct collection name for products
                    localField: "_id",
                    foreignField: "_id",
                    as: "productDetails"
                }
            },
            { $unwind: { path: "$productDetails", preserveNullAndEmptyArrays: true } }, // Preserve empty results for debugging
            { $project: { _id: 1, totalSold: 1, productName: "$productDetails.productName" } }
        ]);
        //console.log("Top Seller Aggregation Result:", topSeller);
        //console.log("Top Selling Product Aggregation Result:", topSellingProduct);
        res.status(200).json({
            totalCustomers,
            totalSellers,
            totalItemsSold: totalItemsSold[0]?.totalSold || 0,
            totalSurveys,
            totalRevenue: totalRevenue[0]?.totalRevenue || 0,
            todaysRevenue: todaysRevenue[0]?.todaysRevenue || 0,
            topSeller: topSeller[0]?.sellerName || "N/A",
            topSellingProduct: topSellingProduct[0]?.productName || "N/A"
        });
    } catch(err){
        console.error("Error fetching admin dashboard overview:", err);
        res.status(500).json({ message: "Error fetching admin dashboard overview" });  
    }
});
//total active users
app.get('/totalActiveUsers', checkAdmin, async (req, res) => {
    try {
        const activeSellers = await newUser.countDocuments({ role: 'seller'});
        const activeBuyers = await newUser.countDocuments({ role: 'buyer'});

        res.status(200).json({
            activeSellers,
            activeBuyers
        });
    } catch (error) {
        console.error("Error fetching active users:", error);
        res.status(500).json({ message: "Error fetching active users" });
    }
});
//deactivate seller
app.post('/deactivateSeller', checkAdmin, async (req, res) => {
    try {
        const { username } = req.body;

        if (!username) {
            return res.status(400).json({ message: "Seller username is required" });
        }

        const seller = await newUser.findOneAndDelete({ username, role: 'seller' });
        if (!seller) {
            return res.status(404).json({ message: "Seller not found" });
        }


        res.status(200).json({ message: "Seller deactivated successfully" });
    } catch (error) {
        console.error("Error deactivating seller:", error);
        res.status(500).json({ message: "Error deactivating seller" });
    }
});
//deactivate user
app.post('/deactivateUser', checkAdmin, async (req, res) => {
    try {
        const { username } = req.body;

        if (!username) {
            return res.status(400).json({ message: "Username is required" });
        }

        const user = await newUser.findOneAndDelete({ username, role: 'buyer' });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }



        res.status(200).json({ message: "User deactivated successfully" });
        window.location.reload();
    } catch (error) {
        console.error("Error deactivating user:", error);
        res.status(500).json({ message: "Error deactivating user" });
    }
});
//survey insights
app.get('/surveyInsights', async (req, res) => {
  try {
    // 1. Total Surveys
    const totalSurveys = await Survey.countDocuments();

    // 2. Top Referral Sources (percentage)
    const referralAgg = await Survey.aggregate([
      { $group: { _id: "$hearAboutUs", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    const referralTotal = referralAgg.reduce((sum, r) => sum + r.count, 0);
    const referralSources = referralAgg.map(r => ({
      source: r._id,
      percentage: referralTotal ? Math.round((r.count / referralTotal) * 100) : 0
    }));

    // 3. Tea Drinking Frequency (percentage)
    const freqAgg = await Survey.aggregate([
      { $group: { _id: "$drinkFrequency", count: { $sum: 1 } } }
    ]);
    const freqTotal = freqAgg.reduce((sum, f) => sum + f.count, 0);
    const teaFrequency = {};
    freqAgg.forEach(f => {
      teaFrequency[f._id] = freqTotal ? Math.round((f.count / freqTotal) * 100) : 0;
    });

    // 4. Factors in Tea Choice (percentage, assuming importantFactors is an array)
    const factorsAgg = await Survey.aggregate([
      { $unwind: "$importantFactors" },
      { $group: { _id: "$importantFactors", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    const factorsTotal = factorsAgg.reduce((sum, f) => sum + f.count, 0);
    const choiceFactors = factorsAgg.map(f => ({
      label: f._id,
      percentage: factorsTotal ? Math.round((f.count / factorsTotal) * 100) : 0
    }));

    // 5. Purchase History (percentage)
    const purchaseAgg = await Survey.aggregate([
      { $group: { _id: "$purchased", count: { $sum: 1 } } }
    ]);
    const purchaseTotal = purchaseAgg.reduce((sum, p) => sum + p.count, 0);
    let purchased = { yes: 0, no: 0 };
    purchaseAgg.forEach(p => {
      if (typeof p._id === "string" && p._id.toLowerCase() === "yes") {
        purchased.yes = purchaseTotal ? Math.round((p.count / purchaseTotal) * 100) : 0;
      } else if (typeof p._id === "string" && p._id.toLowerCase() === "no") {
        purchased.no = purchaseTotal ? Math.round((p.count / purchaseTotal) * 100) : 0;
      }
    });

    // 6. Recent Feedback (last 5, most recent first)
    const feedbackDocs = await Survey.find({ feedback: { $exists: true, $ne: "" } })
      .sort({ _id: -1 })
      .limit(5)
      .select("feedback -_id");
    const feedback = feedbackDocs.map(doc => doc.feedback);

    res.json({
      totalSurveys,
      referralSources,
      teaFrequency,
      choiceFactors,
      purchased,
      feedback
    });
  } catch (err) {
    console.error("Error fetching survey insights:", err);
    res.status(500).json({ message: "Error fetching survey insights" });
  }
});

//seller dashboard middleware
app.get('/sellerDashboardOverview', async (req, res) => {
    try {
        const sellerId = req.session.userId;
        // Total products
        const totalProducts = await Product.countDocuments({ seller: sellerId });
        // Recent order
        const recentOrder = await Order.findOne({ sellerId }).sort({ orderDate: -1 });
        // Revenue summary
        const revenue = await Order.aggregate([
            { $match: { sellerId: new mongoose.Types.ObjectId(sellerId) } },
            { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } }
        ]);
        // Low stock products
        const lowStockProducts = await Product.find({ 
            seller: new mongoose.Types.ObjectId(sellerId), 
            productCount: { $lt: 5 } 
        });
        res.status(200).json({
            totalProducts,
            recentOrder,
            revenue: revenue.length > 0 ? revenue[0].totalRevenue : 0,
            lowStockProducts
        });
    } catch (error) {
        console.error("Error fetching seller dashboard overview:", error);
        res.status(500).json({ message: "Error fetching seller dashboard overview" });
    }
});
//stock refilling
app.post('/refillStock', async (req, res) => {
    if(req.session.isAuthenticated){
        try{
            const sellerId = req.session.userId; // Get the seller ID from the session
            const { productName, productQuantity } = req.body; // Get product name and stock increment value

            if (!productName || productQuantity === undefined) {
                return res.status(400).json({ message: "Product name and stock to add are required" });
            }
            // Find the product and ensure it belongs to the seller
            const product = await Product.findOne({ productName, seller: sellerId });
            if (!product) {
                return res.status(404).json({ message: "Product not found or unauthorized access" });
            }
            product.productCount += parseInt(productQuantity, 10);
            await product.save();
            res.status(200).json({ message: "Stock incremented successfully", product });
        } catch(error){
            console.error("Error refilling stock:", error);
            res.status(500).json({ message: "Error refilling stock" });
        }
    }
})

//buyerDashboard middleware
app.get('/getUsername', async (req, res) => {
    try{
        const userId = req.session.userId;
        if(!userId){
            return res.status(401).json({ message: "User not authenticated" });
        }
        const user = await newUser.findById(userId);
        if(!user){
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ username: user.username})
    }catch (err) {
        console.log(err);
    }
})

//cart operations
// Add product to cart
app.post('/addToCart', async (req, res) => {
    if (req.session.isAuthenticated) {
        try {
            const userId = req.session.userId;
            const { productId } = req.body;

            const product = await Product.findById(productId);
            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }

            const user = await newUser.findById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            const cartItem = user.cart.find(item => item.productId && item.productId.toString() === productId);
            if (cartItem) {
                cartItem.quantity += 1; // Increment quantity if already in cart
            } else {
                user.cart.push({
                    productId: product._id,
                    productName: product.productName,
                    productPrice: product.productPrice,
                    productPhoto: product.productPhoto,
                    sellerId: product.seller, // Add sellerId to the cart
                    quantity: 1
                });
            }

            await user.save();
            res.status(200).json({ message: "Product added to cart successfully" });
        } catch (error) {
            console.error("Error adding product to cart: ", error);
            res.status(500).json({ message: "Error adding product to cart" });
        }
    } else {
        res.status(401).json({ message: "User not authenticated" });
    }
});
//update cart
app.post('/updateCart', async (req, res) => {
    if (req.session.isAuthenticated) {
        console.log("request received to update cart")
        try {
            const userId = req.session.userId;
            const { productId, quantity } = req.body; // We get the productId and the new quantity

            if (quantity <= 0) {
                return res.status(400).json({ message: "Quantity must be at least 1" });
            }

            const user = await newUser.findById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            // Find the cart item
            const cartItem = user.cart.find(item => item._id.toString() === productId);
            // console.log(productId)
            // console.log(quantity)
            if (!cartItem) {
                return res.status(404).json({ message: "Product not in cart" });
            }
            // Update the quantity in the cart
            cartItem.quantity = quantity;

            await user.save();
            res.status(200).json({ message: "Cart updated successfully", cart: user.cart });
        } catch (error) {
            console.error("Error updating cart: ", error);
            res.status(500).json({ message: "Error updating cart" });
        }
    } else {
        res.status(401).json({ message: "User not authenticated" });
    }
});
// Fetch cart items for the user
app.get('/getCart', async (req, res) => {
    if (req.session.isAuthenticated) {
        try {
            const userId = req.session.userId;
            const user = await newUser.findById(userId);

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            //console.log("Cart data:", user.cart); // Print the cart data to the console

            res.json({ cart: user.cart });
        } catch (error) {
            console.error("Error fetching cart items:", error);
            res.status(500).json({ message: "Error fetching cart items" });
        }
    } else {
        res.status(401).json({ message: "User not authenticated" });
    }
});
//remove from cart
app.post('/removeFromCart', async (req, res) => {
    if (req.session.isAuthenticated) {
        try {
            //console.log("request received to remove from cart")

            const userId = req.session.userId;
            const { productId } = req.body;
            const user = await newUser.findById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            //console.log(user.cart);
            // Find and remove the product from the cart
            const productIndex = user.cart.findIndex(item => item._id.toString() === productId);
            if (productIndex === -1) {
                return res.status(404).json({ message: "Product not found in cart" });
            }
            
            user.cart.splice(productIndex, 1); // Remove product from cart
            //window.location.reload(); // Reload the page to reflect changes
            await user.save();
            
            res.status(200).json({ message: "Product removed from cart successfully" });
        } catch (error) {
            console.error("Error removing product to cart: ",error);
            res.status(500).json({ message: "Error removing product from cart" });
        }
    } else {
        res.status(401).json({ message: "User not authenticated" });
    }
});
//clear cart
app.post('/clearCart', async (req, res) => {
    if (req.session.isAuthenticated) {
        try {
            const userId = req.session.userId;
            const user = await newUser.findById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            
            user.cart = []; // Clear the cart
            await user.save();
            
            res.status(200).json({ message: "Cart cleared successfully" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error clearing cart" });
        }
    } else {
        res.status(401).json({ message: "User not authenticated" });
    }
});
app.post('/checkout', async (req, res) => {
    if (req.session.isAuthenticated) {
        try {
            const userId = req.session.userId;
            const { cartItems } = req.body;

            // console.log("Cart Items:", cartItems);
            // Reduce stock for each product
            for (const item of cartItems) {
                const product = await Product.findById(item.productId);
                if (!product) {
                    return res.status(404).json({ message: `Product not found: ${item.productName}` });
                }

                // Check if enough stock is available
                if (product.productCount < item.quantity) {
                    return res.status(400).json({ message: `Insufficient stock for: ${item.productName}` });
                }

                // Reduce the product count
                product.productCount -= item.quantity;
                await product.save();
            }

            // Save the order in the Order collection
            const sellerId = cartItems[0].sellerId; // Use sellerId from the first cart item
            const newOrder = new Order({
                sellerId: sellerId,
                buyerId: userId,
                products: cartItems,
                totalAmount: cartItems.reduce((total, item) => total + item.productPrice * item.quantity, 0),
                orderDate: new Date()
            });
            await newOrder.save();

            // Clear the user's cart
            const user = await newUser.findById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            user.cart = [];
            await user.save();

            res.status(200).json({ message: "Checkout successful" });
        } catch (error) {
            console.error("Error during checkout:", error);
            res.status(500).json({ message: "Error during checkout" });
        }
    } else {
        res.status(401).json({ message: "User not authenticated" });
    }
});

//middleware for logout in homepage
app.get("/user", (req, res) => {
    if (req.session && req.session.isAuthenticated) {
      return res.json({
        isAuthenticated: true,
        role: req.session.role
      });
    } else {
      return res.json({
        isAuthenticated: false,
      });
    }
});

//shop middlewares
app.get('/getProducts', async (req, res) => {
    try {
        const products = await Product.find().populate('seller', 'name');  // Populate seller name if necessary
        
        const formattedProducts = products.map(product => ({
            ...product.toObject(),
            productPhoto: `http://localhost:3000/${product.productPhoto.replace(/\\/g, '/')}` // Ensure forward slashes for URLs
        }));

        res.json({ products: formattedProducts });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error fetching products" });
    }
});

//route protection
function isAuthenticated(req, res, next) {
  if (req.session.isAuthenticated) {
    return next();
  } else {
    res.status(401).send('Not authenticated');
  }
}

app.get('/protected', isAuthenticated, (req, res) => {
  if (req.session.isAuthenticated) {
    return res.json({ isAuthenticated: true, role: req.session.role });
  }
  res.status(403).json({ message: 'Forbidden' });
});


//logout
function handleLogout(req, res) {
    const role = req.session.role;
    const userId = req.session.userId;
    
    console.log(`${role} (UserID: ${userId}) logging out`);// Optional logging
    
    req.logOut(err => {
        if(err) {
            console.log("Logout error:", err);
            return res.status(500).json({message: "Logout failed"});
        }
        
        req.session.destroy(err => {
            if(err) {
                return res.status(500).json("Session destruction failed");
            }
            res.status(200).json({message: 'logged out'});
        });
    });
}

// Single logout route with role checking middleware
app.delete('/logout', (req, res, next) => {
    // Allow logout for all authenticated users
    if (!req.isAuthenticated()) {
        return res.status(401).json({message: 'Not logged in'});
    }
    handleLogout(req, res);
});

//role-based logout
app.delete('/sellerLogout', checkSeller, handleLogout);
app.delete('/adminLogout', checkAdmin, handleLogout);

app.get('/AdminDashboard', checkAdmin, (req, res) => {
    res.json({message: 'welcome to admin dashboard!'})
})
app.get('/SellerDashboard' , checkSeller, (req, res) => {
    res.json({message: 'welcome to seller dashboard!'})
})


app.listen(3000, () => {
    console.log('server is running on port 3000')
})