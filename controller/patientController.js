

// import Patient from "../Models/Patient.js";
// import User from "../Models/User.js"; 
// export const getAllPatients = async (req, res) => {
//   try {
//     const patients = await Patient.find().sort({ createdAt: -1 });
//     res.status(200).json({ success: true, data: patients });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "System Error: Unable to retrieve patient records." });
//   }
// };

// // @desc    Get Single Patient by ID
// // @route   GET /api/patients/:id
// export const getPatientById = async (req, res) => {
//   try {
//     const patient = await Patient.findById(req.params.id);
//     if (!patient) return res.status(404).json({ success: false, message: "Clinical Error: Record not found." });
//     res.status(200).json({ success: true, data: patient });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "System Error: " + err.message });
//   }
// };

// // // @desc    Add New Patient
// // // @route   POST /api/patients/add
// // export const addPatient = async (req, res) => {
// //   try {
// //     const { name, age, gender, phone, disease } = req.body; 
// //     const newPatient = await Patient.create({ name, age, gender, phone, disease });
// //     res.status(201).json({ success: true, data: newPatient });
// //   } catch (err) {
// //     res.status(400).json({ success: false, message: "Registration Failed: Verify patient details." });
// //   }
// // };

// // @desc    Update Patient Record
// // @route   PUT /api/patients/update/:id
// export const updatePatient = async (req, res) => {
//   try {
//     const updatedPatient = await Patient.findByIdAndUpdate(
//       req.params.id, 
//       req.body, 
//       { new: true, runValidators: true }
//     );
//     if (!updatedPatient) return res.status(404).json({ success: false, message: "Update Error: Patient not found." });
//     res.status(200).json({ success: true, data: updatedPatient });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Clinical System Error: Update failed." });
//   }
// };

// // @desc    Delete Patient Record
// // @route   DELETE /api/patients/delete/:id
// export const deletePatient = async (req, res) => {
//   try {
//     const patient = await Patient.findByIdAndDelete(req.params.id);
//     if (!patient) return res.status(404).json({ success: false, message: "Delete Error: Record does not exist." });
//     res.status(200).json({ success: true, message: "Patient record purged successfully." });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Deletion failed." });
//   }
// };

// // @desc    Legacy Prescribe (Optional - If not using Doctor Controller)
// // @route   POST /api/patients/prescribe
// export const prescribePatient = async (req, res) => {
//   try {
//     const { patientId, diagnosis, symptoms, medicines } = req.body;
//     const patient = await Patient.findById(patientId);
//     if (!patient) return res.status(404).json({ success: false, message: "Patient not found." });

//     patient.prescriptions = patient.prescriptions || [];
//     patient.prescriptions.push({ diagnosis, symptoms, medicines, date: new Date() });

//     await patient.save();
//     res.status(200).json({ success: true, message: "Prescription saved successfully." });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Prescription Error: " + err.message });
//   }
// };



// // @desc    Get Patient's Own Dashboard Data
// // @route   GET /api/patients/my-dashboard
// export const getMyDashboard = async (req, res) => {
//   try {
//     // req.user._id humein protect middleware se milega
//     const patientData = await Patient.findOne({ userId: req.user._id });
    
//     if (!patientData) {
//       return res.status(404).json({ success: false, message: "Profile not found." });
//     }

//     res.status(200).json({ success: true, data: [patientData] }); // Array mein bhej rahe hain taake frontend map kar sakay
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Server Error" });
//   }
// };








// // @desc    Add New Patient (Auth + Profile)
// export const addPatient = async (req, res) => {
//   try {
//     const { name, email, password, age, gender, phone, disease } = req.body; 

//     // 1. Check karein ke email pehle se toh nahi hai
//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ success: false, message: "Email already registered." });

//     // 2. User account banayen (Login ke liye)
//     const user = await User.create({
//       name,
//       email,
//       password, // Password hashing middleware agar hai toh automatic ho jayega
//       role: "patient"
//     });

//     // 3. Patient Medical Profile banayen (Linking with userId)
//     const newPatient = await Patient.create({ 
//       userId: user._id, // ✅ Link with User
//       name, 
//       age, 
//       gender, 
//       phone, 
//       disease 
//     });

//     res.status(201).json({ 
//       success: true, 
//       message: "Patient registered successfully",
//       data: newPatient 
//     });
//   } catch (err) {
//     
//     res.status(400).json({ success: false, message: "Registration Failed: " + err.message });
//   }
// };

// // // @desc    Get All Patients (With User Details)
// // export const getAllPatients = async (req, res) => {
// //   try {
// //     // .populate('userId') use karne se email aur auth details bhi mil jayengi
// //     const patients = await Patient.find().sort({ createdAt: -1 });
// //     res.status(200).json({ success: true, data: patients });
// //   } catch (err) {
// //     res.status(500).json({ success: false, message: "Unable to retrieve records." });
// //   }
// // };

// // ... baaki update/delete functions aapke bilkul sahi hain
























// import Patient from "../Models/Patient.js";
// import User from "../Models/User.js";

// // --- LOGGING HELPER ---
// const logError = (fnName, err) => {
//     console.error(`\n🔥 ERROR in ${fnName}:`);
//     console.error(`Message: ${err.message}`);
//     console.error(`Stack: ${err.stack}\n`);
// };

// export const getAllPatients = async (req, res) => {
//   try {
   
//     const patients = await Patient.find().sort({ createdAt: -1 });
   
//     res.status(200).json({ success: true, data: patients });
//   } catch (err) {
//     logError("getAllPatients", err);
//     res.status(500).json({ success: false, message: "Unable to retrieve records.", error: err.message });
//   }
// };

// export const getPatientById = async (req, res) => {
//   try {
   
//     const patient = await Patient.findById(req.params.id);
//     if (!patient) {
//         console.warn("⚠️ Patient not found in database.");
//         return res.status(404).json({ success: false, message: "Record not found." });
//     }
//     res.status(200).json({ success: true, data: patient });
//   } catch (err) {
//     logError("getPatientById", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// export const updatePatient = async (req, res) => {
//   try {
   
//     const updatedPatient = await Patient.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     );
//     if (!updatedPatient) {
//         console.warn("⚠️ Update failed: Patient not found.");
//         return res.status(404).json({ success: false, message: "Patient not found." });
//     }
    
//     res.status(200).json({ success: true, data: updatedPatient });
//   } catch (err) {
//     logError("updatePatient", err);
//     res.status(500).json({ success: false, message: "Update failed.", error: err.message });
//   }
// };

// export const deletePatient = async (req, res) => {
//   try {
//     const patient = await Patient.findByIdAndDelete(req.params.id);
//     if (!patient) return res.status(404).json({ success: false, message: "Record does not exist." });
//     res.status(200).json({ success: true, message: "Patient record purged successfully." });
//   } catch (err) {
//     logError("deletePatient", err);
//     res.status(500).json({ success: false, message: "Deletion failed." });
//   }
// };

// export const prescribePatient = async (req, res) => {
//   try {
//     const { patientId, diagnosis, symptoms, medicines } = req.body;
    
//     const patient = await Patient.findById(patientId);
//     if (!patient) {
//         console.error("❌ Prescription Error: Patient ID not found in DB.");
//         return res.status(404).json({ success: false, message: "Patient not found." });
//     }

//     patient.prescriptions = patient.prescriptions || [];
//     patient.prescriptions.push({ diagnosis, symptoms, medicines, date: new Date() });

//     await patient.save();
//     res.status(200).json({ success: true, message: "Prescription saved." });
//   } catch (err) {
//     logError("prescribePatient", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// export const getMyDashboard = async (req, res) => {
//   try {
//     // Sab se pehle check karein req.user aa bhi raha hai ya nahi
//     if (!req.user) {
//         console.error("❌ CRITICAL: 'req.user' is undefined. Is 'protect' middleware applied?");
//         return res.status(401).json({ success: false, message: "User not authenticated." });
//     }

    
//     const patientData = await Patient.findOne({ userId: req.user._id });
   
//     if (!patientData) {
//       console.warn(`⚠️ Profile not found for UserID: ${req.user._id}. Database mein check karein ke kya is User ki ID Patient collection mein 'userId' field mein mojud hai?`);
//       return res.status(404).json({ success: false, message: "Profile not found." });
//     }

//    res.status(200).json({ success: true, data: [patientData] }); 
//   } catch (err) {
//     logError("getMyDashboard", err);
//     res.status(500).json({ success: false, message: "Server Error", error: err.message });
//   }
// };

// export const addPatient = async (req, res) => {
//   try {
//     const { name, email, password, age, gender, phone, disease } = req.body;
    
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//         console.warn(`⚠️ Registration aborted: ${email} already exists.`);
//         return res.status(400).json({ success: false, message: "Email already registered." });
//     }

//     const user = await User.create({ name, email, password, role: "patient" });
    
//     const newPatient = await Patient.create({
//       userId: user._id, 
//       name, age, gender, phone, disease
//     });

//     res.status(201).json({ success: true, message: "Registered successfully", data: newPatient });
//   } catch (err) {
//     logError("addPatient", err);
//     res.status(400).json({ success: false, message: "Registration Failed: " + err.message });
//   }
// };














import Patient from "../Models/Patient.js";
import User from "../Models/User.js";

// --- LOGGING HELPER ---
const logError = (fnName, err) => {
    console.error(`\n🔥 ERROR in ${fnName}:`);
    console.error(`Message: ${err.message}`);
};

// 1. REGISTER / ADD PATIENT (Receptionist ke liye)
export const addPatient = async (req, res) => {
  try {
    const { name, email, password, age, gender, phone, disease } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, message: "Email already registered." });

    const user = await User.create({ name, email, password: password || "12345678", role: "patient" });
    
    const newPatient = await Patient.create({
      userId: user._id, 
      name, 
      age, 
      gender, 
      phone, 
      // 💡 FIX: 'disease' ko 'medicalHistory' array mein save karein
      medicalHistory: disease ? [disease] : [] 
    });

    res.status(201).json({ success: true, message: "Registered successfully", data: newPatient });
  } catch (err) {
    logError("addPatient", err);
    res.status(400).json({ success: false, message: "Registration Failed: " + err.message });
  }
};

// 2. PRESCRIBE PATIENT (Doctor ke liye - History update karne ke liye)
export const prescribePatient = async (req, res) => {
  try {
    const { patientId, diagnosis, symptoms, medicines } = req.body;
    
    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ success: false, message: "Patient not found." });

    // 💡 FIX: Agar aapke Schema mein 'prescriptions' field nahi hai, 
    // toh usey 'medicalHistory' mein push karein ya Schema mein field add karein.
    // Hum yahan 'prescriptions' array maintain kar rahe hain:
    if (!patient.prescriptions) patient.prescriptions = [];

    patient.prescriptions.push({ 
        diagnosis, 
        symptoms, 
        medicines, 
        date: new Date() 
    });

    // Saath hi lastVisit bhi update karein
    patient.lastVisit = new Date();

    await patient.save();
    res.status(200).json({ success: true, message: "Prescription saved successfully." });
  } catch (err) {
    logError("prescribePatient", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// 3. GET MY DASHBOARD (Patient ke liye history dekhne ke liye)
// export const getMyDashboard = async (req, res) => {
//   try {
//     if (!req.user) return res.status(401).json({ success: false, message: "User not authenticated." });

//     // 💡 FIX: Patient data ke saath uski sari prescriptions/history fetch ho rahi hye
//     const patientData = await Patient.findOne({ userId: req.user._id });
   
//     if (!patientData) return res.status(404).json({ success: false, message: "Profile not found." });

//     res.status(200).json({ success: true, data: [patientData] }); 
//   } catch (err) {
//     logError("getMyDashboard", err);
//     res.status(500).json({ success: false, message: "Server Error", error: err.message });
//   }
// };



export const getMyDashboard = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "User not authenticated." });
    }

    // 💡 FIX 1: .populate('prescriptions') add kiya
    // Taake Patient ke saath uski sari prescriptions bhi load ho jayein
    const patientData = await Patient.findOne({ userId: req.user._id })
      .populate({
        path: 'prescriptions',
        options: { sort: { createdAt: -1 } } // Taki latest prescription sabse upar ho
      });
   
    if (!patientData) {
      return res.status(404).json({ success: false, message: "Profile not found." });
    }

    // 💡 FIX 2: frontend Array(1) expect kar raha tha, isliye [patientData] hi bhej rahe hain
    res.status(200).json({ success: true, data: [patientData] }); 

  } catch (err) {
    console.error("Error in getMyDashboard:", err); // Simple log for debugging
    res.status(500).json({ success: false, message: "Server Error", error: err.message });
  }
};
// ... baaki functions (getAllPatients, updatePatient) same rahenge

export const getAllPatients = async (req, res) => {
  try {
   
    const patients = await Patient.find().sort({ createdAt: -1 });
   
    res.status(200).json({ success: true, data: patients });
  } catch (err) {
    logError("getAllPatients", err);
    res.status(500).json({ success: false, message: "Unable to retrieve records.", error: err.message });
  }
};



export const updatePatient = async (req, res) => {
  try {
   
    const updatedPatient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedPatient) {
        console.warn("⚠️ Update failed: Patient not found.");
        return res.status(404).json({ success: false, message: "Patient not found." });
    }
    
    res.status(200).json({ success: true, data: updatedPatient });
  } catch (err) {
    logError("updatePatient", err);
    res.status(500).json({ success: false, message: "Update failed.", error: err.message });
  }
};

export const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ success: false, message: "Record does not exist." });
    res.status(200).json({ success: true, message: "Patient record purged successfully." });
  } catch (err) {
    logError("deletePatient", err);
    res.status(500).json({ success: false, message: "Deletion failed." });
  }
};



export const getPatientById = async (req, res) => {
  try {
   
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
        console.warn("⚠️ Patient not found in database.");
        return res.status(404).json({ success: false, message: "Record not found." });
    }
    res.status(200).json({ success: true, data: patient });
  } catch (err) {
    logError("getPatientById", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
