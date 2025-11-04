import mongoose from "mongoose";


const userSchema = ({
name: String,
email:{
    type:String,
    unique:true,
},
phone: Number,
reason: String,


})

const  Education = mongoose.model("Education", userSchema);

export default Education;