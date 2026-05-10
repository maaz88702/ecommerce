const express=require("express");

const mongoose = require("mongoose");

const UserSchema= new mongoose.Schema({
    user_name:{
        type:String,
        min:3,
        max:15,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique: true,
    },
    password:{
        type:String,
        required:true
    },
    cpassword:{
        type:String,
        required:true
    }
})

const User=mongoose.model("User",UserSchema)
module.exports=User;