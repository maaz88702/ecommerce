const jwt = require("jsonwebtoken")
const cookieParser = require("cookie-parser");


// VARIFICATION FUNCTION
const jwt_varification = (req, res, next) => {
    const token = req.cookies.jwt;
    if (token) {
        const decode_token=jwt.verify(token,process.env.JWTSECRET)
        console.log("token data ",decode_token)
        next();
    }
    else {
        res.redirect("http://localhost:3000/login");
    }
}

module.exports=jwt_varification;