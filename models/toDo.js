const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const taskSchema=new Schema({
    description:{type:String, required:true},
    date:{type:Date, required:true},
    uid:{type:String, required:true},
});

const tSchema=mongoose.model("todo",taskSchema);
module.exports=tSchema;