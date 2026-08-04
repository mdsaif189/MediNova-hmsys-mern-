import Appointment from "../models/Appointment.js"; // Adjust the path as needed

export const getNextTokenForSlot = async (doctorId, date, time) => {
  const lastAppointment = await Appointment.findOne({ 
    doctorId, 
    date, 
    time 
  }).sort({ token: -1 });

  return lastAppointment ? (lastAppointment.token + 1) : 1;
};