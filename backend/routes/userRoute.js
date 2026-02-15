import express from "express";
import userController from "../controllers/userController.js";
import upload from "../config/multer.js";
import PDFDocument from "pdfkit";
import User from "../models/customer.js";
import path from "path";
const router = express.Router();
router.get("/allUser", userController.getAllUser);
router.post("/signup", upload.single("image"), userController.signup);
router.post("/signin", userController.signin);
router.get("/logout", userController.logout);
router.put("/update/:id", userController.editUserById);
router.delete("/delete/:id", userController.deleteUserById);
router.get("/find/:id", userController.getUserByID);
router.get("/download-pdf", async (req, res) => {
  try {
    const users = await User.find();

    const doc = new PDFDocument({ margin: 30, size: "A4" });

    res.setHeader("Content-Disposition", "attachment; filename=users.pdf");
    res.setHeader("Content-Type", "application/pdf");

    doc.pipe(res);

    doc.fontSize(18).text("Users List", { align: "center" });
    doc.moveDown(1);

    // Table column positions
    const tableTop = 80;
    const itemHeight = 50; // image ke liye thoda extra height
    const columnPositions = {
      sno: 50,
      name: 80,
      email: 200,
      mobile: 350,
      state: 420,
      city: 480,
      image: 520,
    };

    // Table Header
    doc.fontSize(12).text("S.No", columnPositions.sno, tableTop);
    doc.text("Name", columnPositions.name, tableTop);
    doc.text("Email", columnPositions.email, tableTop);
    doc.text("Mobile", columnPositions.mobile, tableTop);
    doc.text("State", columnPositions.state, tableTop);
    doc.text("City", columnPositions.city, tableTop);
    doc.text("Image", columnPositions.image, tableTop);

    let y = tableTop + 25;

    for (let index = 0; index < users.length; index++) {
      const user = users[index];

      doc.text(index + 1, columnPositions.sno, y);
      doc.text(user.name, columnPositions.name, y);
      doc.text(user.email, columnPositions.email, y);
      doc.text(user.mobile, columnPositions.mobile, y);
      doc.text(user.state || "", columnPositions.state, y);
      doc.text(user.city || "", columnPositions.city, y);

      // Image path
      if (user.image) {
        const imgPath = path.join("uploads", user.image); // aapke upload folder ka relative path
        try {
          doc.image(imgPath, columnPositions.image, y - 5, {
            width: 40,
            height: 40,
          });
        } catch (err) {
          console.error("Image not found:", imgPath, err);
        }
      }

      y += itemHeight;

      // Page break if Y exceeds page height
      if (y > 750) {
        doc.addPage();
        y = 50;
      }
    }

    doc.end();
  } catch (err) {
    console.error(err);
    res.status(500).send("PDF generation failed");
  }
});

export default router;
