const express=require("express");
const router=express.Router();
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapAsync.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js")
const multer  = require('multer')
const {storage}=require("../cloudConfig.js")
const upload = multer({ storage })

const listingController=require("../controllers/listings.js")

 //Index route:
  router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(isLoggedIn,
    upload.array('listing[image]',5),validateListing,
    wrapAsync(listingController.createListing));

 //new route
 router.get("/new",isLoggedIn,listingController.renderNewForm);
 
 //my-listings route(owner dashboard)
 router.get("/my-listings",isLoggedIn,wrapAsync(listingController.myListings));
 
 
 //search route
 router.get("/search",wrapAsync(listingController.searchListings));

 router.get("/wishlist", isLoggedIn, wrapAsync(listingController.myWishlist));

 //wishlist toggle
 router.post("/:id/wishlist", isLoggedIn, wrapAsync(listingController.toggleWishlist));

 
 router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(isLoggedIn,isOwner, 
    upload.array('listing[image]',5),
    validateListing,wrapAsync(listingController.updateListing))
  .delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));

 //Edit route
 router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));

 module.exports=router;