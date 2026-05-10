const express = require("express");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const jwt=require("jsonwebtoken")
const User = require("../models/User.js");
const cookieParser = require("cookie-parser");

const signup_get = async (req, res) => {
    try {
        console.log("signup route");
        res.status(200).render("signup");
    }
    catch (err) {
        res.status(500).json({
            message: err.message,

        })
    }
}

const signup_post = async (req, res) => {
    const password = req.body.password;
    const cpassword = req.body.cpassword;
    const { name, email } = req.body;
    if (password.length < 8) {
        res.status(400).send("password must be atlease 8 charactes")
    } else {
        try {

            if (password === cpassword) {
                let data = await User.findOne({ email })

                if (!data) {
                    let hash_password = await bcrypt.hash(password, 10);
                    // console.log(hash_password);
                    const new_user = new User({
                        user_name: name,
                        email: email,
                        password: hash_password,
                        cpassword: hash_password
                    })
                    await new_user.save();
                    const token=jwt.sign(email,process.env.JWTSECRET)
                    console.log(`jwt token ${token}`)
                    res.cookie("jwt",token)
                    res.status(200).redirect("http://localhost:3000/");
                }
                else {
                    res.send("user already exist");
                }



            }
            else {
                res.status(400).send("invalid data");

            }
        }
        catch (err) {
            res.status(500).json({
                message: err.message
            });
        }

    }

}


module.exports = { signup_get, signup_post };