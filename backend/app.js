if(process.env.NODE_ENV!="production"){
  require("dotenv").config()
  console.log("NODE_ENV is:", process.env.NODE_ENV);
}

const express=require("express");
const app=express();
app.set("trust proxy",1);
const mongoose=require("mongoose");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js");
const session=require("express-session");
const MongoStore = require('connect-mongo');
const flash=require("connect-flash");
const LocalStrategy=require("passport-local");
const passport=require("passport");
const User=require("./models/user.js")
const mongoSanitize=require("express-mongo-sanitize");
const helmet=require("helmet");

const listingRouter=require("./routes/listing.js")
const reviewRouter=require("./routes/review.js")
const userRouter=require("./routes/user.js");
const bookingRouter=require("./routes/booking.js");

const dbUrl=process.env.ATLASDB_URL

main()
.then(()=>{
    console.log("Connected to DB");
})
.catch((err)=>{
  console.log(err);
});

async function main(){
    await mongoose.connect(dbUrl);
}

const store=MongoStore.create({
  mongoUrl:dbUrl,
  crypto:{
    secret:process.env.SECRET,
  },
  touchAfter:24*3600,
})
store.on("error",()=>{
  console.log("Error in Mongo Session store",err)
})
const sessionOptions={
store,
secret:process.env.SECRET,
resave:false,
saveUninitialized:true,
cookie:{
  expires:Date.now()+7*24*60*60*1000,
  maxAge:7*24*60*60*1000,
  httpOnly:true,
  secure:process.env.NODE_ENV==="production"?true:false,
}
};


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"..","frontend","views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname,"..","frontend","public")));


app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session())
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

 app.use((req,res,next)=>{
  res.locals.success=req.flash("success");
  res.locals.error=req.flash("error");
  res.locals.currUser=req.user;
  next();
 });
 app.use(mongoSanitize());
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: [
                    "'self'",
                    "'unsafe-inline'",
                    "https://cdn.jsdelivr.net",
                    "https://api.mapbox.com",
                ],
                workerSrc: [
                    "'self'",
                    "blob:",
                ],
                styleSrc: [
                    "'self'",
                    "'unsafe-inline'",
                    "https://cdn.jsdelivr.net",
                    "https://cdnjs.cloudflare.com",
                    "https://fonts.googleapis.com",
                    "https://api.mapbox.com",
                ],
                fontSrc: [
                    "'self'",
                    "https://cdnjs.cloudflare.com",
                    "https://fonts.gstatic.com",
                ],
                imgSrc: [
                    "'self'",
                    "https:",
                    "data:",
                ],
                connectSrc: [
                    "'self'",
                    "https://api.mapbox.com",
                    "https://events.mapbox.com",
                    "https://cdn.jsdelivr.net",
                ],
            },
        },
    })
);


 app.use("/listings",listingRouter);
 app.use("/listings/:id/reviews",reviewRouter);
 app.use("/",userRouter);
 app.use("/",bookingRouter);
 
app.get("/",(req,res)=>{
  res.redirect("/listings");
});

 //express error
 app.all("*",(req,res,next)=>{
   next(new ExpressError(404,"Page Not found!"))
 })

 //error handler middleware
app.use((err,req,res,next)=>{
   let {statusCode=500,message="Something went wrong!"}=err;
   res.status(statusCode).render("error.ejs",{message})
   //res.status(statusCode).send(message);
 })
 app.listen(8080,()=>{
    console.log("Server is listening on port 8080");
 });