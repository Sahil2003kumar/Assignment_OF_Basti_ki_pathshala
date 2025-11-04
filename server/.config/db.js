import mongoose from "mongoose";


const connectDb = ()=>{
try {
    mongoose.connect("mongodb://localhost:27017/education",{
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
    console.log("Db is connected");
} catch (error) {
    console.log("Db errror");
}
}


export default connectDb;

