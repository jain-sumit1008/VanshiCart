import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on('connected',()=>console.log("Mongoose connected to Database"));
    await mongoose.connect(`${process.env.MONGODB_URI}/vanshiDB`);
  } catch (error) {
    console.error(error.message);
  }
}
export default connectDB;