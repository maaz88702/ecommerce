const router=require("express").Router();
const signupcontroller=require("../controllers/signup.controller");

router.get("/",signupcontroller.signup_get);
router.post("/",signupcontroller.signup_post);

module.exports=router;