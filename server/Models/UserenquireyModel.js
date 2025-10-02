const mongoose = require("mongoose");

const UserenquireySchema = mongoose.Schema({
    name:String,
    email:String,
    phone:Number,
    message:String
});

module.exports = mongoose.model('userenquire',UserenquireySchema)