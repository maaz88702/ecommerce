const router=require("express").Router();
const products_listcontroller=require("../controllers/products_list.controller");

router.get("/",products_listcontroller);

module.exports=router;