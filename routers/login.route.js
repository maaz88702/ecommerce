const router=require("express").Router();
const logincontroller=require("../controllers/login.controller");

router.get("/",logincontroller.login_get);
router.post("/",logincontroller.login_post);

module.exports=router;