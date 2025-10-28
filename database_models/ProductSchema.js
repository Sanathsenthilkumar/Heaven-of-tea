const mongoose = require('mongoose');

const newProduct = new mongoose.Schema({
    productName: String,
    productPrice: Number,
    productCount: {
        type: Number,
        default: 0
    },
    productPhoto: String,
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    addedAt: {
        type: Date,
        default: Date.now
    }
});
const Product = mongoose.model("Product", newProduct);
module.exports = Product;