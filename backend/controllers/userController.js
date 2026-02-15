import User from "../models/customer.js";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import bcrypt from "bcrypt";
class UserController {
  async signup(req, res) {
    try {
      const { name, email, password, mobile, state, city, description } =
        req.body;
      const file = req.file;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const count = await User.countDocuments();
      const role = count === 0 ? "admin" : "user";

      let savedFileName = null;

      if (file) {
        const { buffer, originalname } = file;
        const ext = path.extname(originalname);
        savedFileName = `${email}${ext}`;

        const uploadDir = path.join(process.cwd(), "uploads");
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }

        const savePath = path.join(uploadDir, savedFileName);
        await fs.promises.writeFile(savePath, buffer);
      }

      const newUser = new User({
        name,
        email,
        password: hashedPassword,
        mobile,
        state,
        city,
        description,
        image: savedFileName ?? "",
        role,
      });

      await newUser.save();

      res.status(201).json({
        message: "User registered successfully",
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          image: newUser.image,
        },
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
  async signin(req, res) {
    try {
      const { email, password } = req.body;
      console.log(req.body);
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      const token = jwt.sign({ id: user._id, role: user.role }, "SECRET_KEY", {
        expiresIn: "5h",
      });
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
        maxAge: 5 * 60 * 60 * 1000,
      });
      res.status(200).json({
        message: "Login successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
  async logout(req, res) {
    try {
      console.log("helllo");
      res.clearCookie("token");

      return res.status(200).json({
        success: true,
        message: "Logout successful",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Logout failed",
        error: error.message,
      });
    }
  }
  async getUserByID(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ message: "User not found" });

      res.status(200).json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getAllUser(req, res) {
    try {
      const users = await User.find();
      res.status(200).json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
  async editUserById(req, res) {
    try {
      const { id } = req.params;
      const token = req.cookies.token;
      console.log(token);
      if (!token) {
      }
      const t = await jwt.verify(token, "SECRET_KEY");
      if (t.role !== "admin") {
        return res
          .status(403)
          .json({ message: "you have not permission to update the user" });
      }
      const updatedUser = await User.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json(updatedUser);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async deleteUserById(req, res) {
    try {
      const token = req.cookies.token;
      console.log(token);
      if (!token) {
      }
      const t = await jwt.verify(token, "SECRET_KEY");
      if (t.role !== "admin") {
        return res
          .status(403)
          .json({ message: "you have not permission to delete the user" });
      }
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ message: "User not found" });
      await User.findByIdAndDelete(user._id);
      res.status(200).json({ message: "User delete succesfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

export default new UserController();
