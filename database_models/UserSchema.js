const mongoose = require('mongoose');

const newUser = new mongoose.Schema({
    username: {
        type: String
    },
    password: {
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ['buyer', 'seller', 'admin'],
        required: true
    },
    cart: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            productName: String,
            productPrice: Number,
            productPhoto: String,
            sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'userDetails' },
            quantity: { type: Number, default: 1 }
        }
    ],
    businessName: {
        type: String,
        required: function () {
            return this.role === 'seller';
        }
    },
    businessAddress: {
        type: String,
        required: function () {
            return this.role === 'seller';
        }
    },
    sellerPhoto: {
        type: String,
        required: function () {
            return this.role === 'seller';
        }
    },
    sellerDocument: {
        type: String,
        required: function () {
            return this.role === 'seller';
        }
    }
});

const userDetails = mongoose.model("userDetails", newUser);
module.exports = userDetails;