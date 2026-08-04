import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://saifm8143_db_user:MediNova123@cluster0.kpehnm1.mongodb.net/MediNova",
    )
    .then(() => {
      console.log("DATABASE CONNECTED");
    })
    .catch(() => {
      console.log("Somtihng Error DB Not Connected");
    });
};
