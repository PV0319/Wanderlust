const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const rateLimit=require("express-rate-limit");

const userController=require("../controllers/users.js");


const limiter=rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5, 
    handler:(req,res)=>{
        req.flash("error","Too many attempts,please try again after some time");
        res.redirect("/login")
    }
});

router
.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));

router
.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl,limiter,
passport.authenticate("local",
{failureRedirect:"/login",failureFlash:true})
,userController.login);

router.get("/logout",userController.logout)

module.exports=router;
