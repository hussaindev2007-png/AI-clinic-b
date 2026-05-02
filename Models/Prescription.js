


import mongoose from "mongoose";

// const prescriptionSchema = new mongoose.Schema({
//   patientId: { 
//     type: mongoose.Schema.Types.ObjectId, 
//     ref: "Patient", 
//     required: [true, "Patient ID is required"] 
//   },
//   doctorId: { 
//     type: mongoose.Schema.Types.ObjectId, 
//     ref: "User", 
//     required: [true, "Doctor ID is required"] 
//   },
//   symptoms: { 
//     type: String, 
//     required: true 
//   },
//   diagnosis: { 
//     type: String, 
//     required: true 
//   },
//   suggestedTests: { type: [String], default: [] },
 

//   medicines: [{
//   name: { type: String, required: true },
//   dosage: { type: String, required: true }, 
//   duration: { type: String, required: true }, 
//   instruction: { type: String },
//   medType: { type: String } 
// }],
//   advice: { type: String },
  
  
//   aiSummary: { type: String }, 
//   riskLevel: { 
//     type: String, 
//     enum: ["Low", "Moderate", "High"], 
//     default: "Low" 
//   }, 
//   followUpDate: { type: Date }, 
// }, { timestamps: true });
// prescriptionSchema.index({ patientId: 1, createdAt: -1 });

// const Prescription = mongoose.model("Prescription", prescriptionSchema);
// export default Prescription;














const prescriptionSchema = new mongoose.Schema({
  // Nayi field: Taake Prescription aur Appointment ka link ban jaye
  appointmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Appointment",
    required: [true, "Appointment ID is required"]
  },
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Patient", 
    required: [true, "Patient ID is required"] 
  },
  doctorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: [true, "Doctor ID is required"] 
  },
  // ... baaki fields same rahengi
  symptoms: { type: String, required: true },
  diagnosis: { type: String, required: true },
  suggestedTests: { type: [String], default: [] },
  medicines: [{
    name: { type: String, required: true },
    dosage: { type: String, required: true }, 
    duration: { type: String, required: true }, 
    instruction: { type: String },
    medType: { type: String } 
  }],
  advice: { type: String },
  aiSummary: { type: String }, 
  riskLevel: { 
    type: String, 
    enum: ["Low", "Moderate", "High"], 
    default: "Low" 
  }, 
  followUpDate: { type: Date }, 
}, { timestamps: true });

prescriptionSchema.index({ patientId: 1, createdAt: -1 });

const Prescription = mongoose.model("Prescription", prescriptionSchema);
export default Prescription;