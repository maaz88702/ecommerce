const express = require("express");
const jwt = require("jsonwebtoken")
const Products = require("../models/Products");
const User = require("../models/User");
const Cart = require("../models/Cart");

const cartcontroller_get = (req, res) => {
    console.log("cart route");
    res.render("cart");
}

const cartcontroller_param = async (req, res) => {
// completely wrong try next time
// completely wrong try next time
// completely wrong try next time
// completely wrong try next time
// completely wrong try next time
// completely wrong try next time
// completely wrong try next time
// completely wrong try next time
try{


    const _id = req.params._id;
    Products.find({ _id: _id }).then((product) => {
        const token = req.cookies.jwt;
        const email = jwt.verify(token, process.env.JWTSECRET);
        User.find({ email: email }).then(async (user) => {
            console.log(product)
            const cart_item = new Cart({
                user:user._id,
                Cart_items:product._id,
                total_items:1,
                total_price:product.price

            });
            await cart_item.save()
        }).catch((err) => {
                console.log(err)

            })


    }).catch((err) => {
        console.log(err)
    })
}catch(err){
    console.log(err)
}
}
module.exports = { cartcontroller_get, cartcontroller_param };