const router=require("express").Router();
const product_details=require("../controllers/product_details.controller");


// ROUTES
router.get("/",product_details.product_details_get);
router.get("/product/:_id",product_details.product_get);

// EXPORTS
module.exports=router;