// import mongoose from "mongoose";

// const patientSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   age: { type: Number, required: true },
//   gender: { type: String, required: true },
//   phone: { type: String, required: true },
//   disease: { type: String, default: "None" }
// }, { timestamps: true });

// const Patient = mongoose.model("Patient", patientSchema);
// export default Patient;




// import mongoose from "mongoose";

// const patientSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   age: { type: Number, required: true },
//   gender: { type: String, required: true },
//   phone: { type: String, required: true },
 
// }, { timestamps: true });

// // IS LINE KO UPDATE KIYA GAYA HAI:
// const Patient = mongoose.models.Patient || mongoose.model("Patient", patientSchema);

// export default Patient;








// // Models/Patient.js
// import mongoose from "mongoose";

// const patientSchema = new mongoose.Schema({
//  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
//   name: { type: String, required: true },
//   age: Number,
//   gender: String,
//   bloodGroup: String,
//   address: String,
//   medicalHistory: [String], // e.g., ["Heart Attack", "Diabetes"]
//   lastVisit: { type: Date, default: Date.now }
// }, { timestamps: true });
// const Patient = mongoose.models.Patient || mongoose.model("Patient", patientSchema);

// export default Patient;






// Models/Patient.js
import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
  name: { type: String, required: true },
  age: Number,
  gender: String,
  bloodGroup: String,
  address: String,
  medicalHistory: [String],
  lastVisit: { type: Date, default: Date.now }
}, { 
  timestamps: true,
  toJSON: { virtuals: true }, // Ye zaroori hai virtuals dikhane ke liye
  toObject: { virtuals: true }
});

// --- YE HAI ASLI FIX ---
// Hum Patient model ko bata rahe hain ke uski prescriptions "Prescription" model mein hain
patientSchema.virtual('prescriptions', {
  ref: 'Prescription',      // Kis model se data lana hai
  localField: '_id',        // Patient ki apni ID
  foreignField: 'patientId' // Prescription model mein jo field patient ko point karti hai
});

const Patient = mongoose.models.Patient || mongoose.model("Patient", patientSchema);
export default Patient;