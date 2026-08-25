import Appointment from "../Models/Appointment.js"

export const getNextTokenForSlot = async (doctorId, date, time) => {
  const lastAppointment = await Appointment.findOne({ 
    doctorId, 
    date, 
    time 
  }).sort({ token: -1 });

  return lastAppointment ? (lastAppointment.token + 1) : 1;
};