 const Listing=require("../models/listing.js")
 const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
 const mapToken=process.env.MAP_TOKEN
 const geocodingClient=mbxGeocoding({accessToken:mapToken})

module.exports.index=async(req,res)=>{
    const listingPerPage=8;
    const page=parseInt(req.query.page)||1;
    const skip=(page-1)*listingPerPage;

    const totalListings=await Listing.countDocuments({});
    const totalPages=Math.ceil(totalListings/listingPerPage);
    
    const allListings=await Listing.find({})
    .populate("reviews")
    .skip(skip).limit(listingPerPage)
     
    res.render("listings/index.ejs",{
      allListings,currentPage:page,totalPages
    });
 }

 module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new.ejs");
 }

 module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id).populate({path:"reviews",
    populate:{path:"author"}}).populate("owner");
    if(!listing){
      req.flash("error","Listing you requested for does not exist");
      res.redirect("/listings")
    }
    console.log(listing)
    res.render("listings/show.ejs",{listing});
 }

module.exports.createListing=async(req,res,next)=>{
  let response= await geocodingClient
  .forwardGeocode({
    query: req.body.listing.location,
    limit: 1
  })
    .send();
    
 let images = req.files.map((file) => {
    return { url:file.path, filename:file.filename };
});
  const newListing=new Listing(req.body.listing);
   newListing.owner=req.user._id;

   newListing.image=images;
   newListing.geometry =response.body.features[0].geometry
   
    let savedListing=await newListing.save();
     console.log(savedListing)
      req.flash("success","New Listing Created");
      res.redirect("/listings");
  }
  module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
     const listing= await Listing.findById(id);
     if(!listing){
       req.flash("error","Listing you requested for does not exist");
       res.redirect("/listings")
     }
     let originalImageUrl=listing.image[0].url;
     originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250")
    res.render("listings/edit.ejs",{listing,originalImageUrl});
  }

  module.exports.updateListing=async(req,res)=>{
    let {id}=req.params;
   let listing= await Listing.findByIdAndUpdate(id,{...req.body.listing});
   if(req.files.length>0){
    let images = req.files.map((file) => {
    return { url:file.path, filename:file.filename}
      });
    listing.image=[...listing.image,...images];
    await listing.save();
   }
    req.flash("success","Listing Updated");
    res.redirect(`/listings/${id}`);
  }
  module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing= await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","Listing Deleted");
    res.redirect("/listings");
  }

  module.exports.myListings = async (req, res) => {
    const myListings = await Listing.find({ owner: req.user._id });
    res.render("listings/my-listings.ejs", { myListings });
};

module.exports.toggleWishlist=async(req,res)=>{
    const {id}=req.params;
    const user=req.user;

    const index=user.wishlist.indexOf(id);
    if(index===-1){
      user.wishlist.push(id);
    }else{
      user.wishlist.splice(index,1);
    }
    await user.save();
    res.redirect("back");
};

module.exports.searchListings = async (req, res) => {
    const { q } = req.query;
    const listingsPerPage = 8;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * listingsPerPage;

    let filter = {};
    if (q && q.trim() !== "") {
        filter = {
            $or: [
                { title: { $regex: q, $options: "i" } },
                { location: { $regex: q, $options: "i" } },
                { country: { $regex: q, $options: "i" } },
            ],
        };
    }

    const totalListings = await Listing.countDocuments(filter);
    const totalPages = Math.ceil(totalListings / listingsPerPage);

    const allListings = await Listing.find(filter)
        .populate("reviews")
        .skip(skip)
        .limit(listingsPerPage);

    res.render("listings/index.ejs", {
        allListings,
        searchQuery: q || "",
        currentPage: page,
        totalPages,
    });
};
module.exports.myWishlist = async (req, res) => {
    const wishlistListings = await Listing.find({ _id: { $in: req.user.wishlist } });
    res.render("listings/wishlist.ejs", { wishlistListings });
};