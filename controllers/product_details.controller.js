const express = require("express")
const mongoose = require("mongoose")
const Products = require("../models/Products")

// CONSTROLLER FUNCTIONS
const product_details_get = (req, res) => {
    console.log("product_details Route");
    res.status(200).render("product_details");
}

const product_get =  (req, res) => {
    const _id = req.params._id;
        Products.find({ _id:_id }).then((data) => {
            
            console.log(data)
            res.status(200).render("product_details", { data });

        }).catch((err) => {
            console.log(err)
        
        })
      

}


// EXPORTS
module.exports = { product_details_get, product_get };