const mongoose = require("mongoose");
require("dotenv").config()
mongoose.connect(`${process.env.DBURL}/enquireyusers`)
.then((res)=>{
    console.log("connected");
}).catch((err)=>{
    console.error(err);
})

module.exports = mongoose.connection;