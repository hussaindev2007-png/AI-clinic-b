// import express from 'express';
// const router = express.Router();
// import { registerPatient, bookAppointment, updatePatient, getDailySchedule } from '../controller/receptionistController.js';

// router.post('/register', registerPatient);
// router.post('/book', bookAppointment);
// router.put('/update/:id', updatePatient);
// router.get('/schedule', getDailySchedule);

// export default router;

























// import express from 'express';
// const router = express.Router();
// // Yahan getAllPatients ko bhi import karen
// import { 
//     registerPatient, 
//     bookAppointment, 
//     updatePatient, 
//     getDailySchedule,
//     getAllPatients, 
//     updateAppointmentStatus,
//     cancelAppointment ,
//      updateAppointment,
//     getAppointmentById

    
// } from '../controller/receptionistController.js';

// router.post('/register', registerPatient);
// router.post('/book', bookAppointment);
// router.put('/update/:id', updatePatient);
// router.get('/schedule', getDailySchedule);
// router.get('/all-patients', getAllPatients); 
// router.patch('/appointment/status/:id', updateAppointmentStatus);
// router.delete('/appointment/:id', cancelAppointment );
// router.get('/appointment/:id', getAppointmentById);   // Data fetch karne ke liye
// router.put('/appointment/:id', updateAppointment);


// export default router;
































// import express from 'express';
// const router = express.Router();
// import { 
//     registerPatient, 
//     bookAppointment, 
//     updatePatient, 
//     getDailySchedule,
//     getAllPatients, 
//     updateAppointmentStatus,
//     cancelAppointment,
//     // Naye imports:
//     updateAppointment,
//     getAppointmentById,
//     getLatestAppointmentReason
// } from '../controller/receptionistController.js';

// router.post('/register', registerPatient);
// router.post('/book', bookAppointment);
// router.put('/update/:id', updatePatient);
// router.get('/schedule', getDailySchedule);
// router.get('/all-patients', getAllPatients); 
// router.patch('/appointment/status/:id', updateAppointmentStatus);
// router.delete('/appointment/:id', cancelAppointment);


// router.get('/appointment/:id', getAppointmentById);   
// router.put('/appointment/:id', updateAppointment);

// router.get('/latest-reason/:patientId', getLatestAppointmentReason);  

// export default router;

















// email










import express from 'express';
const router = express.Router();
import { 
    registerPatient, 
    bookAppointment, 
    updatePatient, 
    getDailySchedule,
    getAllPatients, 
    updateAppointmentStatus,
    cancelAppointment,
    updateAppointment,
    getAppointmentById,
    getLatestAppointmentReason
} from '../controller/receptionistController.js';
import { protect, authorize } from "../Middleware/authMiddleware.js"; // Security ke liye

// --- PATIENT MANAGEMENT ---
// Naya patient register karna (User + Patient profile)
router.post('/register', protect, authorize("receptionist", "admin"), registerPatient);

// Saare patients ki list dekhna
router.get('/all-patients', protect, authorize("receptionist", "admin"), getAllPatients);

// Patient ki personal info update karna
router.put('/patient/update/:id', protect, authorize("receptionist", "admin"), updatePatient);


// --- APPOINTMENT MANAGEMENT ---
// Nayi appointment book karna
router.post('/book', protect, authorize("receptionist", "admin"), bookAppointment);

// Daily schedule dekhna
router.get('/schedule', protect, authorize("receptionist", "admin", "doctor"), getDailySchedule);

// Appointment ka status (Pending/Completed) update karna
router.patch('/appointment/status/:id', protect, authorize("receptionist", "admin"), updateAppointmentStatus);

// Appointment cancel/delete karna
router.delete('/appointment/:id', protect, authorize("receptionist", "admin"), cancelAppointment);

// Specific appointment fetch karna (Edit form ke liye)
router.get('/appointment/:id', protect, authorize("receptionist", "admin"), getAppointmentById);   

// Poori appointment details update karna
router.put('/appointment/:id', protect, authorize("receptionist", "admin"), updateAppointment);


// --- MEDICAL UTILS ---
// Patient ki sabse purani/latest waja jan-na
router.get('/latest-reason/:patientId', protect, getLatestAppointmentReason);  

export default router;