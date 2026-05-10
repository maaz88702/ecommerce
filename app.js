const express = require("express");
const app = express();
const cookieParser=require("cookie-parser")
const connection = require("./config/conn.js");
const ejs = require("ejs");
const bodyParser = require("body-parser");
require("dotenv").config({ path: "./config/.env" });
const bcrypt=require("bcryptjs");


const Products = require("./models/Products.js");
const User = require("./models/User.js");
const Shipping_address = require("./models/Shipping_address.js");
const Cart = require("./models/Cart.js");
const Cart_items = require("./models/Cart_items.js");
// multer needs to be installed
// const multer=require("multer");
// const controller = require("./controllers/router_functions.js");


app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded({ extended: false }));
app.use(bodyParser.urlencoded({ extended: true }));

// app.use(express.Router())

app.use(express.static("public"));
app.set("view engine", "ejs");
const port = process.env.PORT || 4000;

const homeRoute = require("./routers/home.route.js")
const wishlistRoute = require("./routers/wishlist.route.js")
const cartRoute = require("./routers/cart.route.js")
const signupRoute = require("./routers/signup.route.js")
const loginRoute = require("./routers/login.route.js")
const products_listRoute = require("./routers/products_list.route.js")
const product_detailsRoute = require("./routers/product_details.route.js")
const product_uploadRoute=require("./routers/product_upload.route.js");



app.use("/", homeRoute);
app.use("/wishlist", wishlistRoute);
app.use("/cart", cartRoute);
app.use("/signup", signupRoute);
app.use("/login", loginRoute);
app.use("/products_list", products_listRoute);
app.use("/product_details", product_detailsRoute)
app.use("/product_upload",product_uploadRoute)

// Shipping_address.find({})
// .then((data)=>{
//     console.log(data)
// })
// User.find({})
// .then((data)=>{
//     console.log(data)
// })



// app.get("/product_upload", (req, res) => {
//     res.render("product_upload");
// })
// app.post("/product_upload", product_upload = (req, res) => {
//     // uploadOptions.single("image"),
//     // let storage=multer.diskStorage({
//     //     destination:(req,file,cb)=>{
//     //         cb(null,"images/products");
//     //     },
//     //     fileName:(req,file,cb)=>{
//     //         let fileName=Date.now()+file.extName;
//     //         cb(null,fileName);
//     //     }

//     // })

//     // let upload=multer({
//     //     storage:storage,
//     // })
//     const new_product = new Products({
//         product_name: req.body.product_name,
//         product_description: req.body.description,
//         // // const images=req.body.images;
//         // // multer requires for product image upload   
//         price: req.body.price

//     })
//     new_product.save().then(() => {
//         console.log("product inserted successfully...");
//         res.status(200).send("Good lucks");
//     }).catch((err) => {
//         console.log(err);
//         // res.json({
//         //     message:new err.message;
//         // });
//         res.status(400).send("some error occurs...");
//     });
// })

app.listen(port, () => {
    console.log(`server started at ${port}..`);
})