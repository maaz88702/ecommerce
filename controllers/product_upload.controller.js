const express = require("express")
const mongoose = require("mongoose")
const multer = require("multer")
const Products = require("../models/Products.js")


// MULTER FUNCTION HERE
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./public/images/products/")
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + "-" + Date.now() + file.originalname)
    }
})

const upload = multer({ storage: storage })


// GET METHOD HERE
const product_upload_get = (req, res) => {
    console.log("product_upload Route");
    res.status(200).render("product_upload");
}



// POST METHOD HERE
const product_upload_post = async (req, res) => {
    try {

        const { product_name, product_description, price } = req.body;
        const newProduct = new Products({
            product_name: product_name,
            product_description: product_description,
            main_images: req.file.filename,
            price: price,
        });

        await newProduct.save()
        res.status(201).redirect("/");



    }
    catch (err) {
        res.status(404).json({
            message: err.message,
            success: false
        })
    }
}


// EXPORTS HERE
module.exports = { product_upload_get, product_upload_post, upload };