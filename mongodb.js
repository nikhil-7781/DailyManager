const mongoose=require("mongoose");
const uri = "mongodb+srv://nikv7781:alpha7781@cluster0.ggpsptz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";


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
