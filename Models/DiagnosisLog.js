// import mongoose from "mongoose";

// const diagnosisLogSchema = new mongoose.Schema({
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
//   doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   symptoms: { type: String, required: true },
//   aiResponse: { type: String, required: true }, 
//   riskLevel: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
//   createdAt: { type: Date, default: Date.now }
// });

// export default mongoose.model("DiagnosisLog", diagnosisLogSchema);










// import mongoose from "mongoose";

// const diagnosisLogSchema = new mongoose.Schema({
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
//   doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   symptoms: { type: String, required: true },
//   aiResponse: { type: String, required: true }, 
//   riskLevel: { 
//     type: String, 
//     enum: ["Low", "Moderate", "High"], 
//        default: "Low" 
//   },
//   createdAt: { type: Date, default: Date.now }
// });

// export default mongoose.model("DiagnosisLog", diagnosisLogSchema);




import mongoose from "mongoose";

const diagnosisLogSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  symptoms: { type: String, required: true },
  
  // AI se aane wala data ab alag fields mein save hoga
  diagnosis: { type: String },
  riskLevel: { type: String, enum: ["Low", "Moderate", "High"], default: "Low" },
  aiSummary: { type: String },
  suggestedTests: [String],
  medicines: [
    {
      name: String,
      dosage: String,
      duration: String,
      instruction: String,
      medType: String
    }
  ],
  advice: { type: String },
  
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("DiagnosisLog", diagnosisLogSchema);