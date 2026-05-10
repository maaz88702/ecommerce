const express = require("express");
const mongoose = require("mongoose");
const jwt = require('jsonwebtoken');
const cookieParser = require("cookie-parser");
const model = require("../models/User");
const Products = require("../models/Products")

const home = (req, res) => {
    console.log("home route");
    Products.find({}).then((data) => {
        res.render("home", { data });
    }).catch(err => console.log(err));
}

module.exports = home;