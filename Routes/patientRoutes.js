// import express from "express";
// import Patient from "../Models/Patient.js";
// import { protect, authorize } from "../Models/authMiddleware.js";

// const router = express.Router();

// // Patient add karne ki API (Admin ya Receptionist ke liye)
// router.post("/add", protect, authorize("admin", "receptionist"), async (req, res) => {
//   try {
//     const newPatient = await Patient.create(req.body);
//     res.status(201).json({ success: true, data: newPatient });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Saare patients dekhne ki API (Admin ya Doctor ke liye)
// router.get("/all", protect, authorize("admin", "doctor"), async (req, res) => {
//   try {
//     const patients = await Patient.find();
//     res.json({ success: true, data: patients });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;

// import express from "express";
// import { 
//   getAllPatients, 
//   getPatientById, 
//   addPatient, 
//   updatePatient, 
//   deletePatient, 
//   prescribePatient 
// } from "../controller/patientController.js";
// import { protect, authorize } from "../Middleware/authMiddleware.js";

// const router = express.Router();

// // Publicly protected routes (All authenticated users)
// router.get("/all", protect, getAllPatients);
// router.get("/:id", protect, getPatientById);

// // Specific Role Routes
// router.post("/add", protect, authorize("admin", "receptionist"), addPatient);
// router.put("/update/:id", protect, authorize("admin", "doctor"), updatePatient);
// router.delete("/delete/:id", protect, authorize("admin", "receptionist"), deletePatient);
// router.post("/prescribe", protect, authorize("doctor"), prescribePatient);

// export default router;
// .................................................




// updated








// import express from "express";
// import { 
//   getAllPatients, 
//   getPatientById, 
//   addPatient, 
//   updatePatient, 
//   deletePatient, 
//    getMyDashboard,
//   prescribePatient 
// } from "../controller/patientController.js";
// import { protect, authorize } from "../Middleware/authMiddleware.js";

// const router = express.Router();

// // 1. GET ALL - Sub se upar rakhein (Admin, Doctor, Receptionist dekh sakte hain)
// router.get("/all", protect, authorize("admin", "doctor", "receptionist"), getAllPatients);

// // 2. ADD NEW - Admin aur Receptionist add kar sakte hain
// router.post("/add", protect, authorize("admin", "receptionist"), addPatient);

// // 3. GET SINGLE - Specific ID se data nikalna
// router.get("/:id", protect, getPatientById);

// // 4. UPDATE - Admin details change kare ya Doctor medical info
// router.put("/update/:id", protect, authorize("admin", "doctor"), updatePatient);

// // 5. DELETE - Sirf Admin ya Receptionist records nikal sakte hain
// router.delete("/delete/:id", protect, authorize("admin"), deletePatient); // Professional tip: Delete sirf admin ko dein toh behtar hai

// // 6. PRESCRIBE - Sirf Doctor ke liye
// router.post("/prescribe", protect, authorize("doctor"), prescribePatient);

// router.get("/my-dashboard", protect, authorize("patient"), getMyDashboard);
// export default router;






















// oder










import express from "express";
import { 
  getAllPatients, 
  getPatientById, 
  addPatient, 
  updatePatient, 
  deletePatient, 
  getMyDashboard,
  prescribePatient 
} from "../controller/patientController.js";
import { protect, authorize } from "../Middleware/authMiddleware.js";

const router = express.Router();

// 1. Static Routes (Jo fix hain unhe hamesha upar rakhein)
router.get("/all", protect, authorize("admin", "doctor", "receptionist"), getAllPatients);

// ✅ DASHBOARD KO ID SE UPAR RAKHEIN
// Taake Express ise ID na samajh le
router.get("/my-dashboard", protect, authorize("patient"), getMyDashboard);

// 2. Action Routes
router.post("/add", protect, authorize("admin", "receptionist"), addPatient);
router.post("/prescribe", protect, authorize("doctor"), prescribePatient);

// 3. Dynamic Routes (Jin mein :id hye, wo hamesha niche aate hain)
router.get("/:id", protect, getPatientById); 
router.put("/update/:id", protect, authorize("admin", "doctor"), updatePatient);
router.delete("/delete/:id", protect, authorize("admin"), deletePatient);

export default router;