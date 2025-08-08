const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const journalSchema=new Schema({
    title:{type:String,required:true},
    description:{type:String, required:true},
    date:{type:Date, required:true},
    uid:{type:String, required:true},
});

const jSchema=mongoose.model("journal",journalSchema);
module.exports=jSchema;
