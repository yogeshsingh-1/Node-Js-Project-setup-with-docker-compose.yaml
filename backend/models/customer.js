import mongoose from "mongoose";
const schema = {
  name: {
    type: String,
    required: true,
    trim: true,
  },
  mobile: {
    type: Number,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique : true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
  },
  state: {
    type: String,
    required: true,
    trim: true,
  },
  city: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  image: {
    type: String,
    // required: true,
    trim: true,
  },
  role: {
    type: String,
    required: true,
    enum: ["admin", "user"],
    default: "user",
    trim: true,
  },
};
const userSchema = new mongoose.Schema(schema);
userSchema.pre("save", async function (next) {
  const User = mongoose.model("User");
  const count = await User.countDocuments();
  if (count === 0) {
    this.role = "admin";  
  }
  next();
});

const User = mongoose.model("User", userSchema);
export default User;