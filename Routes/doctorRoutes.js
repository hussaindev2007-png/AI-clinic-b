// import Appointment from "../models/Appointment.js"; // Appointment model import karein

// import User from "../models/User.js";
// import express from "express";
// import Prescription from "../models/Prescription.js";
// import { protect, authorize } from "../Middleware/authMiddleware.js";

// const router = express.Router();

// // --- PRESCRIPTION ADD KARNE KA ROUTE ---
// router.post("/add", protect, authorize("doctor", "admin"), async (req, res) => {
//     try {
//         // 1. Frontend se saara data extract karein
//         const { 
//             patientId, 
//             symptoms, 
//             diagnosis, 
//             medicines, 
//             advice, 
//             suggestedTests, 
//             aiSummary, 
//             riskLevel 
//         } = req.body;

//         if (!req.user) {
//             return res.status(401).json({ 
//                 success: false, 
//                 message: "User authentication failed." 
//             });
//         }

//         // 2. Database mein save karein (Sari fields ke sath)
//         const prescription = await Prescription.create({
//             patientId,
//             doctorId: req.user._id || req.user.id, 
//             symptoms,
//             diagnosis,
//             medicines: medicines || [],
//             advice,
//             suggestedTests: suggestedTests || [], // Ab ye Array (empty) nahi rahega
//             aiSummary: aiSummary || "",           // AI ki summary save hogi
//             riskLevel: riskLevel || "Low"         // Risk level save hoga
//         });

//         console.log("✅ Prescription Saved in DB:", prescription);

//         res.status(201).json({ 
//             success: true, 
//             message: "Prescription added successfully", 
//             data: prescription 
//         });

//     } catch (err) {
//         console.error("❌ Database Error:", err.message);
//         res.status(500).json({ 
//             success: false, 
//             message: "Database Error: " + err.message 
//         });
//     }
// });

// // --- PATIENT HISTORY GET KARNE KA ROUTE ---
// router.get("/patient-history/:id", protect, authorize("doctor", "admin" ,"receptionist"), async (req, res) => {
//     try {
//         const history = await Prescription.find({ patientId: req.params.id })
//             .populate("doctorId", "name")
//             .sort({ createdAt: -1 }); 

//         res.json({ 
//             success: true, 
//             count: history.length,
//             history 
//         });

//     } catch (err) {
//         console.error("❌ History Error:", err.message);
//         res.status(500).json({ success: false, message: err.message });
//     }
// });


// // --- GET DOCTOR'S ASSIGNED PATIENTS ---
// router.get("/my-patients", protect, authorize("doctor"), async (req, res) => {
//     try {
//         const doctorId = req.user._id || req.user.id;

//         // 1. Schema ke mutabiq field ka naam 'doctor' hai
//         // .distinct('patient') se unique patient IDs milengi
//         const patientIds = await Appointment.find({ doctor: doctorId }).distinct("patient");

//         if (!patientIds || patientIds.length === 0) {
//             return res.status(200).json({
//                 success: true,
//                 count: 0,
//                 data: [],
//                 message: "No appointments found for this doctor."
//             });
//         }

//         // 2. Patients ka data fetch karein
//         const patients = await User.find({ _id: { $in: patientIds } }).select("-password");

//         res.status(200).json({
//             success: true,
//             count: patients.length,
//             data: patients
//         });
//     } catch (err) {
//         console.error("❌ Fetching Patients Error:", err.message);
//         res.status(500).json({ success: false, message: "Database Error: " + err.message });
//     }
// });
// export default router;
































// import express from "express";
// import Prescription from "../models/Prescription.js";
// import Appointment from "../models/Appointment.js"; 
// import   Patient from "../models/Patient.js"; 
// import User from "../models/User.js";
// import { protect, authorize } from "../Middleware/authMiddleware.js";

// const router = express.Router();

// // --- 1. GET DOCTOR'S ASSIGNED PATIENTS ---
// // Ye route list dikhayega un patients ki jinki appointment is doctor ke sath hai
// router.get("/my-patients", protect, authorize("doctor"), async (req, res) => {
//     try {
//         const doctorId = req.user._id || req.user.id;

//         // 1. Pehle woh appointments nikalein jo is doctor ki hain
//         // .distinct("patient") humein Patient IDs ka array dega
//         const patientIds = await Appointment.find({ doctor: doctorId }).distinct("patient");

//         if (!patientIds || patientIds.length === 0) {
//             return res.status(200).json({
//                 success: true,
//                 count: 0,
//                 data: [],
//                 message: "No assigned patients found."
//             });
//         }

//         // 2. FIXED: User model ki jagah Patient model se data uthayein
//         const patients = await Patient.find({ _id: { $in: patientIds } });

//         res.status(200).json({
//             success: true,
//             count: patients.length,
//             data: patients
//         });
//     } catch (err) {
//         console.error("❌ Fetching Patients Error:", err.message);
//         res.status(500).json({ success: false, message: "Database Error: " + err.message });
//     }
// });

// // --- 2. PRESCRIPTION ADD KARNE KA ROUTE ---
// router.post("/add", protect, authorize("doctor", "admin"), async (req, res) => {
//     try {
//         const { 
//             patientId, symptoms, diagnosis, medicines, 
//             advice, suggestedTests, aiSummary, riskLevel 
//         } = req.body;

//         const prescription = await Prescription.create({
//             patientId,
//             doctorId: req.user._id || req.user.id, 
//             symptoms,
//             diagnosis,
//             medicines: medicines || [],
//             advice,
//             suggestedTests: suggestedTests || [],
//             aiSummary: aiSummary || "",
//             riskLevel: riskLevel || "Low"
//         });

//         res.status(201).json({ 
//             success: true, 
//             message: "Prescription added successfully", 
//             data: prescription 
//         });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Error saving prescription: " + err.message });
//     }
// });

// // --- 3. PATIENT HISTORY GET KARNE KA ROUTE ---
// router.get("/patient-history/:id", protect, authorize("doctor", "admin", "receptionist"), async (req, res) => {
//     try {
//         const history = await Prescription.find({ patientId: req.params.id })
//             .populate("doctorId", "name")
//             .sort({ createdAt: -1 }); 

//         res.json({ 
//             success: true, 
//             count: history.length,
//             history 
//         });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Error fetching history: " + err.message });
//     }
// });

// export default router;





































// updated

import express from "express";
import { 
    getMyPatients, 
    getMedicalHistory, // <--- 1. Isay add kiya
    addPrescription, 
    getPatientHistory 
} from "../controller/doctorController.js";
import { protect, authorize } from "../Middleware/authMiddleware.js";

const router = express.Router();

// Sab routes Doctor access kar sakta hai
router.use(protect);

// Active Appointments (Pending patients dikhayega)
router.get("/my-patients", authorize("doctor"), getMyPatients);

// Medical History (Completed patients dikhayega - Jo aap dhoond rahe thay)
router.get("/medical-history", authorize("doctor"), getMedicalHistory); // <--- 2. Naya route add kiya

// Prescription add karne ke liye
router.post("/add", authorize("doctor", "admin"), addPrescription);

// Kisi specific patient ki purani history dekhne ke liye
router.get("/patient-history/:id", authorize("doctor", "admin", "receptionist","patient"), getPatientHistory);

export default router;