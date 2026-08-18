const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const {isLoggedIn, validateBooking}=require("../middleware.js");
const bookingController=require("../controllers/bookings.js");


router.post("/listings/:id/book",isLoggedIn,validateBooking,wrapAsync(bookingController.createBooking));
router.get("/my-bookings",isLoggedIn,wrapAsync(bookingController.myBookings));
router.delete("/bookings/:id",isLoggedIn,wrapAsync(bookingController.cancelBooking));

module.exports=router;