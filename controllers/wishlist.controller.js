const express = require("express")

const wishlist = (req, res) => {
    console.log("wishlist route");
    res.render("wishlist");
}


module.exports = wishlist;