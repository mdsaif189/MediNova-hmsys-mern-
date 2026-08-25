import express from "express";
import multer from "multer";

import doctorAuth from "../Middlewares/doctorAuth.js";
import {
  createService,
  deleteService,
  getServiceById,
  getServices,
  updateService,
} from "../Controllers/serviceController.js";

const storage = multer.memoryStorage();
const upload = multer({ storage });

const serviceRouter = express.Router();

// Routes

serviceRouter.get("/", getServices);
serviceRouter.get("/:id", getServiceById);

serviceRouter.post("/", upload.single("image"), createService);
serviceRouter.put("/:id", upload.single("image"), updateService);

serviceRouter.delete("/:id", deleteService);

export default serviceRouter;
