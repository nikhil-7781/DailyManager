const mongoose=require("mongoose");



function connectToMongo(){

    mongoose.connect(uri);
    mongoose.connection.on('connected',()=>{
        console.log("Connected to MongoDB")
});

mongoose.connection.on('error',()=>{
    console.log("Error connecting to MongoDB")
});
}

module.exports={connectToMongo};
