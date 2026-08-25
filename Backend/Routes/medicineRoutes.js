import express from "express";
import {
  addMedicine,
  deleteMedicine,
  getAllMedicines,
  getMedicineById,
  updateMedicine,
  
} from "../Controllers/medicineController.js"; // Note the .js extension

const medicineRouter = express.Router();

// Routes for Admin Medicine Management
medicineRouter.post("/add", addMedicine);
medicineRouter.get("/all", getAllMedicines);
medicineRouter.get("/:id", getMedicineById);
medicineRouter.put("/update/:id", updateMedicine);
medicineRouter.delete("/delete/:id", deleteMedicine);

export default medicineRouter;
