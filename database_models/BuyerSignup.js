const mongoose = require('mongoose')

const buyerSchema = new mongoose.Schema({
    username:String,
    email:String,
    password:String,
    role:String
})

const BuyerSignUp = mongoose.model("buyersignup",buyerSchema)
module.exports = BuyerSignUp