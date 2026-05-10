const router=require("express").Router();
const cartcontroller=require("../controllers/cart.controller");

router.get("/",cartcontroller.cartcontroller_get);
router.get("/:_id",cartcontroller.cartcontroller_param);
module.exports=router;