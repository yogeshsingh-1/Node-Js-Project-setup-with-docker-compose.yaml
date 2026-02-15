import mongoose from "mongoose";

const connectToDB = async () => {
  try {
    await mongoose.connect("mongodb://db:27017/aakash");
    console.log("Connected to DB")
  } catch (e) {
    console.log(e);
  }
};

export default connectToDB;