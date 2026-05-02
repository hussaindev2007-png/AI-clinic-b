// import express from "express";
// import User from "../Models/User.js";

// const router = express.Router();


// router.post("/add-doctor", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "Email already exists" });
//     }

//     const doctor = await User.create({
//       name,
//       email,
//       password,
//       role: "doctor"
//     });

//     res.status(201).json({ 
//       message: "Doctor created successfully", 
//       doctor: { id: doctor._id, name: doctor.name, email: doctor.email } 
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });


// router.get("/stats", async (req, res) => {
//   try {
//     const doctorCount = await User.countDocuments({ role: "doctor" });
//     const patientCount = await User.countDocuments({ role: "patient" });
//     const staffCount = await User.countDocuments({ role: "receptionist" });

//     res.json({
//       doctors: doctorCount,
//       patients: patientCount,
//       staff: staffCount
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
// // // adminRoutes.js mein ye add karein
// // router.get("/doctors", async (req, res) => {
// //   try {
// //     // Sirf wo users layein jin ka role doctor hai
// //     const doctors = await User.find({ role: "doctor" }).select("name email _id");
// //     res.json(doctors);
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// router.get("/doctors", async (req, res) => {
//   try {
//     const doctors = await User.find({ role: "doctor" }).select("name email _id");
//     // Response ko object mein bhejein taaki frontend handle kar sakye
//     res.json({ success: true, data: doctors }); 
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });



// export default router;


































// import express from "express";
// import { addDoctor, getStats, getAllDoctors } from "../controller/adminController.js";
// import { protect, authorize } from "../Middleware/authMiddleware.js";

// const router = express.Router();

// // Sirf Admin hi in routes ko access kar sakay
// router.use(protect);
// router.get('/doctors', protect, authorize('admin', 'receptionist'), getAllDoctors);

// router.post("/add-doctor", addDoctor);
// router.get("/stats", getStats);
// router.get("/doctors", getAllDoctors);

// export default router;











import express from "express";
import { 
  addStaff, // Generic function for both roles
  getStats, 
  getAllDoctors, 
  getAllReceptionists ,
  addDoctor, 
  deleteStaff,
  updateStaff
} from "../controller/adminController.js";
import { protect, authorize } from "../Middleware/authMiddleware.js";

const router = express.Router();

// Sab routes ke liye login zaroori hai
router.use(protect);

// Stats sirf Admin dekh sakay
router.get("/stats", authorize('admin'), getStats);

// Staff management (Sirf Admin staff add kar sakay)
router.post("/add-staff", authorize('admin'), addStaff);

// List fetching (Admin aur Receptionist dono doctors dekh saktay hain)
router.get("/doctors", authorize('admin', 'receptionist'), getAllDoctors);
router.get("/receptionists", authorize('admin'), getAllReceptionists);
router.post("/add-doctor",authorize('admin'), addDoctor);
router.put("/staff/:id", authorize('admin'), updateStaff);
router.delete("/staff/:id", authorize('admin'), deleteStaff);
export default router;