const express = require("express");
const User = require("../models/User.js")
const cookieParser=require("cookie-parser")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const login_get = async (req, res) => {
    try {
        console.log("login route");
       
        res.status(200).render("login");
    }
    catch (err) {
        res.status(500).json({
            message: err.message,

        })
    }
}

const login_post = async (req, res) => {
    try {
        const { email, password } = req.body;
        let data = await User.findOne({ email })
        if (!data) {
            console.log("wrong details")
        }
        else {
            const isMatch = await bcrypt.compare(password, data.password)
            if (!isMatch) {
                res.status(404).send("wrong details")
            }
            else {
                const token=jwt.sign(email,process.env.JWTSECRET)
                    console.log(`jwt token ${token}`)
                    res.cookie("jwt",token)
                    res.status(200).redirect("http://localhost:3000/")
            }
        }
    }
    catch (err) {
        res.status(400).json({
            message: err.message,
            success: false
        })
    }

}


module.exports = { login_get, login_post };