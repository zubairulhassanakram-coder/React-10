import mongoose from "mongoose";
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("database connected");
    } catch (err) {
        console.log("database connection err", err);
    }
}

export default connectDB;