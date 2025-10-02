const express = require("express");
const UserenquireyModel = require("../Models/UserenquireyModel");
const router = express.Router();

router.get("/",(req,res)=>{
    res.send("userequirey")
})
router.post("/create",async (req,res)=>{
    let {name,email,phone,message} = req.body;
    let createuser = await UserenquireyModel.create({
        name,
        email,
        phone,
        message
    })
    res.send(createuser);
});

router.get("/userlist",async (req,res)=>{
    let userlist = await UserenquireyModel.find()
    res.send(userlist)
});

router.delete("/deleteuser/:id",async (req,res)=>{
    let {id} = req.params;
    let deleteduser = await UserenquireyModel.findOneAndDelete({_id:id});
    res.send(deleteduser);
});

router.get("/edituser/:id",async (req,res)=>{
    let {id} = req.params;
    let edituser = await UserenquireyModel.findOne({_id:id});
    res.send(edituser);

});

router.put("/updateuser/:id",async (req,res)=>{
    let {id} = req.params;
    let {name,email,phone,message} = req.body;
    let updateduser = await UserenquireyModel.findOneAndUpdate({_id:id},{
        name,
        email,
        phone,
        message
    })
    res.send(updateduser);
});


module.exports = router