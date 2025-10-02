const express = require("express");
const app = express();

const db = require("./Config/mongooseConfig")
const userenquireyModel = require("./Models/UserenquireyModel")
const Userenquirey = require("./Routers/Userenquirey")

const cors = require("cors");


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.use(cors())


app.get("/",(req,res)=>{
    res.send("welcome")
});

app.use("/userenquirey",Userenquirey)

app.listen(5000);
