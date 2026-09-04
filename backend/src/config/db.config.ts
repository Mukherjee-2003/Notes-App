import mongoose from "mongoose";




const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL || `mongodb://127.0.0.1:27017/notes_app_mern`);
        console.log("MONGODB IS CONNECTED");
    } catch (error) {
        console.error(`MONGODB CONNECTION FAILED: ${error}`);
        process.exit(1);
    }
}

export default connectDB;