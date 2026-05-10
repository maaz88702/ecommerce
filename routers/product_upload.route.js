const express = require("express")
const router = express.Router();
const multer = require("multer")
const mongoose = require("mongoose")
const Products = require("../models/Products.js")
const product_upload = require("../controllers/product_upload.controller");



// ROUTES HERE

router.get("/", product_upload.product_upload_get);

router.post("/", product_upload.upload.single("image"), product_upload.product_upload_post);


// EXPORTS HERE
module.exports = router;
