if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");
const initData = require("./data.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding.js");

const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });
const MONGO_URL = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => console.log("Successfully connected"))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect(MONGO_URL);
    await initDB();
    mongoose.connection.close();
}

const initDB = async () => {
    let testUser = await User.findOne({ username: "testadmin" });
    if (!testUser) {
        const user = new User({ email: "test@example.com", username: "testadmin" });
        testUser = await User.register(user, "password123");
        console.log("Created test user with _id:", testUser._id);
    }

    await Listing.deleteMany({});
    console.log("Number of listings in data.js:", initData.data.length);
   const listingWithGeometry=[];
   for(const obj of initData.data){
    let geometry={
        type:"Point",
        coordinates:[77.209, 28.6139],//fallback if geocoding fails

    };
    try{
        const response=await geocodingClient
        .forwardGeocode({
            query:`${obj.location},${obj.country}`,
            limit:1
        })
        .send();
        
        if(response.body.features.length>0){
            geometry=response.body.features[0].geometry; 
        }
        else{
            console.log(`No geocode result for:${obj.location},${obj.country}`);
        }
    }catch(err){
        console.log(`Geocoding failed for the ${obj.location}`,err.message)
    }
     listingWithGeometry.push({
    ...obj,
    owner:testUser._id,
    geometry
   })

   }

    await Listing.insertMany(listingWithGeometry);
    console.log("data was initialised with real coordinates");
};
