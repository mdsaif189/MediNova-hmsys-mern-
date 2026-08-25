import TokenCounter from "../Models/TokenCounter.js";

export const getNextToken = async (doctorId) => {
  const date = new Date()
    .toLocaleString("en-CA", { timeZone: "Asia/Kolkata" })
    .split(",")[0]; // Gets "YYYY-MM-DD"

  const result = await TokenCounter.findOneAndUpdate(
    { doctorId, date },
    { $inc: { currentToken: 1 } },
    { new: true, upsert: true }, // upsert creates it if it doesn't exist
  );

  return result.currentToken;
};
