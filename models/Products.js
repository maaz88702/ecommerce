const express = require("express")
const mongoose = require("mongoose")
const product_schema = new mongoose.Schema({
    product_name: {
        type: String,
        required: true
    },
    product_description: {
        type: String,
        required:true,
    },
    main_images: {
        type: String,
        requird: true
    },
    // image: [{
    //     type: String,
    //     // required: true
    // }],
    price: {
        type: Number,
        require: true,
    }
})
const Products = mongoose.model("Products", product_schema);
module.exports = Products;