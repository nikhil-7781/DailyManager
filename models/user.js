const mongoose=require('mongoose');
const bcrypt=require('bcrypt');
const Schema=mongoose.Schema;
const jSchema=require("./DailyEntry.js")

const userSchema=new Schema({
    name:{type:String,required:true},
    email:{type:String,unique:true,required:true,
        validate: {
            validator: function(email) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        },
        message:props=> `${props.value} is not a valid email address`
    }
},
    password: {type:String, required:true},
    journalEntries:[{type:Schema.Types.ObjectId, ref:"Journal"}],
});

userSchema.pre("save",async function (next){
    const user=this;
    const hash= await bcrypt.hash(user.password,10);
    this.password=hash;
    next();
});

userSchema.methods.validPassword=async function (password) {
    const user=this;
    const compare=await bcrypt.compare(password,user.password);
    return compare;
}

const userModel=mongoose.model("users",userSchema);
module.exports=userModel;
