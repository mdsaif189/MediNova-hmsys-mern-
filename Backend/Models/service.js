import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true 
    },

    about: { 
      type: String, 
      default: "" 
    },
    
    shortDescription: { 
      type: String, 
      default: "" 
    },

    price: { 
      type: Number, 
      default: 0 
    },
    
    available: { 
      type: Boolean, 
      default: true 
    },

    imageUrl: { 
      type: String, 
      default: null 
    },
    
    imagePublicId: { 
      type: String, 
      default: null 
    },

  
    // Combined Structure: Key is the Date String ("2026-06-15"), Value is Array of times (["10:00 AM"])
   
    slots: { 
      type: Map, 
      of: [String], 
      default: {} 
    },

    instructions: { 
      type: [String], 
      default: [] 
    },

    
    totalAppointments: { 
      type: Number, 
      default: 0 
    },
    completed: { 
      type: Number, 
      default: 0 
    },
    canceled: { 
      type: Number, 
      default: 0 
    },
  },
  {
  
    timestamps: true, 
  }
);

// Compound text index for search routing

serviceSchema.index({ name: "text", shortDescription: "text" });

const Service = mongoose.models.Service || mongoose.model("Service", serviceSchema);

export default Service;