const mongoose = require('mongoose');
const userSurvey = new mongoose.Schema({ 
    userId: String,
    role: String,
    name: String,
    age: Number,
    email: String,
    hearAboutUs: String,
    drinkFrequency: String,
    importantFactors: String,
    purchased: String,
    feedback: String,
})
const Survey = mongoose.model("Survey", userSurvey);
module.exports = Survey;