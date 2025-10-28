const mongoose = require("mongoose")

const sellerSchema =new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    businessName: String,
    businessAddress: String,
    sellerPhoto : String,
    SellerDocument: String,
    role: String
})
const SellerSignUp = mongoose.model("sellersignup",sellerSchema);
module.exports = SellerSignUp;