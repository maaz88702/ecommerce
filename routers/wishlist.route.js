const router=require("express").Router();
const wishlistcontroller=require("../controllers/wishlist.controller");

router.get("/",wishlistcontroller);

module.exports=router;