const express = require("express");
const jwt = require("jsonwebtoken")
const router = express.Router();
const jwt_varification = require("../middlewares/jwt_varification")

const homecontroller = require("../controllers/home.controller.js");

router.get("/", jwt_varification, homecontroller);

module.exports = router;

