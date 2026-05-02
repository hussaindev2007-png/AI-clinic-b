// import Patient from '../Models/Patient.js';
// import Appointment from '../Models/Appointment.js';

// // 1. Naya Mareez Register Karna
// export const registerPatient = async (req, res) => {
//     try {
//         const newPatient = new Patient(req.body);
//         await newPatient.save();
//         res.status(201).json({ message: "Patient Registered!", patient: newPatient });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // 2. Appointment Book Karna
// export const bookAppointment = async (req, res) => {
//     try {
//         const appointment = new Appointment(req.body);
//         await appointment.save();
//         res.status(201).json({ message: "Appointment Booked!", appointment });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // 3. Patient ki details update karna
// export const updatePatient = async (req, res) => {
//     try {
//         const updated = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         res.status(200).json(updated);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // 4. Aaj ka Schedule dekhna
// // export const getDailySchedule = async (req, res) => {
// //     try {
// //         const schedule = await Appointment.find().populate('patient').populate('doctor');
// //         res.status(200).json(schedule);
// //     } catch (error) {
// //         res.status(500).json({ error: error.message });
// //     }
// // };

// export const getDailySchedule = async (req, res) => {
//     try {
       
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         const schedule = await Appointment.find({
//             date: { $gte: today } 
//         })
//         .populate('patient') 
//         .populate('doctor');  

//         res.status(200).json(schedule);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };


























// import Patient from '../Models/Patient.js';
// import Appointment from '../Models/Appointment.js';

// // 1. Naya Mareez Register Karna
// export const registerPatient = async (req, res) => {
//     try {
//         const newPatient = new Patient(req.body);
//         await newPatient.save();
//         res.status(201).json({ message: "Patient Registered!", patient: newPatient });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // 2. Appointment Book Karna
// export const bookAppointment = async (req, res) => {
//     try {
//         const appointment = new Appointment(req.body);
//         await appointment.save();
//         res.status(201).json({ message: "Appointment Booked!", appointment });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // 3. Patient ki details update karna
// export const updatePatient = async (req, res) => {
//     try {
//         const updated = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         res.status(200).json(updated);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // 4. Aaj ka Schedule (With Doctor Filtering Logic)
// export const getDailySchedule = async (req, res) => {
//     try {
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         // Frontend se role aur doctorId aani chahiye (Token ya Query se)
//         // For example: /api/receptionist/schedule?role=doctor&doctorId=123
//         const { role, doctorId } = req.query; 

//         let query = {
//             date: { $gte: today }
//         };

//         // AGAR DOCTOR HAI, TO FILTER LAGA DO
//         if (role === 'doctor' && doctorId) {
//             query.doctor = doctorId; // Sirf us doctor ki appointments
//         }

//         const schedule = await Appointment.find(query)
//             .populate('patient')
//             .populate('doctor');

//         res.status(200).json(schedule);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };
























// export const getDailySchedule = async (req, res) => {
//     try {
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         // Query parameters se role aur doctorId le rahe hain
//         const { role, doctorId } = req.query; 

//         let query = { date: { $gte: today } };

//         // Logic: Agar role doctor hai, to sirf uski ID wali appointments filter karo
//         if (role === 'doctor' && doctorId) {
//             query.doctor = doctorId;
//         }

//         const schedule = await Appointment.find(query)
//             .populate('patient') 
//             .populate('doctor');  

//         res.status(200).json(schedule);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };















// import Patient from '../Models/Patient.js';
// import Appointment from '../Models/Appointment.js';


// export const registerPatient = async (req, res) => {
//     try {
//         const newPatient = new Patient(req.body);
//         await newPatient.save();
//         res.status(201).json({ 
//             success: true,
//             message: "Patient Registered Successfully!", 
//             data: newPatient 
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };

// export const bookAppointment = async (req, res) => {
//     try {
//         const appointment = new Appointment({
//             ...req.body,
//             bookedBy: req.body.bookedBy 
//         });
//         await appointment.save();
//         res.status(201).json({ 
//             success: true,
//             message: "Appointment Booked Successfully!", 
//             data: appointment 
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };


// export const getDailySchedule = async (req, res) => {
//     try {
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         const { role, doctorId } = req.query; 
//         let query = { date: { $gte: today } };

//         if (role === 'doctor' && doctorId) {
//             query.doctor = doctorId;
//         } 

//         const schedule = await Appointment.find(query)
//             .populate('patient') 
//             .populate('doctor', 'name specialization')
//             .populate('bookedBy', 'name')
//             .sort({ date: 1 });
//         res.status(200).json({ success: true, data: schedule });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };


// export const getAllPatients = async (req, res) => {
//     try {
//          const patients = await Patient.find({}).sort({ createdAt: -1 });
//         res.status(200).json({ success: true, data: patients });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };


// export const updatePatient = async (req, res) => {
//     try {
//         const updated = await Patient.findByIdAndUpdate(
//             req.params.id, 
//             req.body, 
//             { new: true }
//         );
        
//         if (!updated) {
//             return res.status(404).json({ success: false, message: "Patient not found" });
//         }

//         res.status(200).json({ success: true, data: updated });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };























// import Patient from '../Models/Patient.js';
// import Appointment from '../Models/Appointment.js';

// // --- REGISTER PATIENT ---
// export const registerPatient = async (req, res) => {
//     try {
//         const newPatient = new Patient(req.body);
//         await newPatient.save();
//         res.status(201).json({ 
//             success: true,
//             message: "Patient Registered Successfully!", 
//             data: newPatient 
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };

// // --- BOOK APPOINTMENT ---
// export const bookAppointment = async (req, res) => {
//     try {
//         const appointment = new Appointment({
//             ...req.body,
//             bookedBy: req.body.bookedBy 
//         });
//         await appointment.save();
//         res.status(201).json({ 
//             success: true,
//             message: "Appointment Booked Successfully!", 
//             data: appointment 
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };

// // --- GET DAILY SCHEDULE ---
// export const getDailySchedule = async (req, res) => {
//     try {
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         const { role, doctorId } = req.query; 
//         let query = { date: { $gte: today } };

//         if (role === 'doctor' && doctorId) {
//             query.doctor = doctorId;
//         } 

//         const schedule = await Appointment.find(query)
//             .populate('patient') 
//             .populate('doctor', 'name specialization')
//             .populate('bookedBy', 'name')
//             .sort({ date: 1 });
//         res.status(200).json({ success: true, data: schedule });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };

// // --- GET ALL PATIENTS ---
// export const getAllPatients = async (req, res) => {
//     try {
//          const patients = await Patient.find({}).sort({ createdAt: -1 });
//         res.status(200).json({ success: true, data: patients });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };

// // --- UPDATE PATIENT INFO ---
// export const updatePatient = async (req, res) => {
//     try {
//         const updated = await Patient.findByIdAndUpdate(
//             req.params.id, 
//             req.body, 
//             { new: true }
//         );
        
//         if (!updated) {
//             return res.status(404).json({ success: false, message: "Patient not found" });
//         }

//         res.status(200).json({ success: true, data: updated });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };


// export const updateAppointmentStatus = async (req, res) => {
//     try {
//         const { status } = req.body; 
//         const updatedApp = await Appointment.findByIdAndUpdate(
//             req.params.id,
//             { status },
//             { new: true }
//         );

//         if (!updatedApp) {
//             return res.status(404).json({ success: false, message: "Appointment not found" });
//         }

//         res.status(200).json({ 
//             success: true, 
//             message: `Status updated to ${status}`, 
//             data: updatedApp 
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };


// export const cancelAppointment = async (req, res) => {
//     try {
//         const deleted = await Appointment.findByIdAndDelete(req.params.id);
//         if (!deleted) {
//             return res.status(404).json({ success: false, message: "Appointment not found" });
//         }
//         res.status(200).json({ success: true, message: "Appointment cancelled successfully" });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };

// // Latest Appointment Reason Fetcher
// export const getLatestAppointmentReason = async (req, res) => {
//     try {
//         const { patientId } = req.params;

//         // Appointment model mein search karein, patient ID match karein
//         // .sort({ createdAt: -1 }) se sabse nayi (latest) appointment milegi
//         const appointment = await Appointment.findOne({ patient: patientId })
//             .sort({ createdAt: -1 })
//             .select("reason");

//         if (!appointment) {
//             return res.status(200).json({ success: true, data: { reason: "" } });
//         }

//         res.status(200).json({ success: true, data: appointment });
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message });
//     }
// };
















































// // --- GET SINGLE APPOINTMENT (Edit form fill karne ke liye) ---
// export const getAppointmentById = async (req, res) => {
//     try {
//         const appointment = await Appointment.findById(req.params.id)
//             .populate('patient', 'name phone')
//             .populate('doctor', 'name');
        
//         if (!appointment) {
//             return res.status(404).json({ success: false, message: "Appointment not found" });
//         }
//         res.status(200).json({ success: true, data: appointment });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };

// // --- UPDATE APPOINTMENT (Full Edit) ---
// export const updateAppointment = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const updatedApp = await Appointment.findByIdAndUpdate(
//             id,
//             { ...req.body }, 
//             { new: true, runValidators: true }
//         ).populate('patient doctor');

//         if (!updatedApp) {
//             return res.status(404).json({ success: false, message: "Appointment not found" });
//         }

//         res.status(200).json({ 
//             success: true, 
//             message: "Appointment Updated Successfully!", 
//             data: updatedApp 
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };













// email










import Patient from '../Models/Patient.js';
import Appointment from '../Models/Appointment.js';
import User from '../Models/User.js'; // 👈 Isay zaroor check karein ke path sahi hai

// --- REGISTER PATIENT (Account + Profile) ---
// export const registerPatient = async (req, res) => {
//     try {
//         const { name, email, age, gender, phone, disease } = req.body;

//         // 1. Validation: Email check karein
//         if (!email) {
//             return res.status(400).json({ success: false, message: "Email is required for registration." });
//         }

//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ success: false, message: "User with this email already exists." });
//         }

//         // 2. Step 1: Create User Account for Login
//         // Note: Aapka User model password hash karta hoga, agar nahi toh bcrypt use karein
//         const user = await User.create({
//             name,
//             email,
//             password: "12345678", // Default Password jo Receptionist bata degi
//             role: "patient"
//         });

//         // 3. Step 2: Create Patient Medical Profile
//         const newPatient = await Patient.create({
//             userId: user._id, // 👈 Linking with User ID
//             name,
//             age,
//             gender,
//             phone,
//             disease
//         });

//         res.status(201).json({ 
//             success: true,
//             message: "Patient Registered Successfully! Login Password: 12345678", 
//             data: newPatient 
//         });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };





export const registerPatient = async (req, res) => {
    try {
        const { name, email, age, gender, phone, disease } = req.body; // disease frontend se aa rahi hye

        // 1. Validation...
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User exists." });
        }

        // 2. Create User...
        const user = await User.create({
            name, email, password: "12345678", role: "patient"
        });

        // 3. Create Patient Profile (Fix Yahan Hye 👇)
        const newPatient = await Patient.create({
            userId: user._id,
            name,
            age,
            gender,
            phone,
            // 'disease' ko 'medicalHistory' array mein convert kar ke bhejein
            medicalHistory: disease ? [disease] : [] 
        });

        res.status(201).json({ 
            success: true,
            message: "Patient Registered!", 
            data: newPatient 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// --- BOOK APPOINTMENT ---
export const bookAppointment = async (req, res) => {
    try {
        const appointment = new Appointment({
            ...req.body,
            // bookedBy: req.user._id // Agar login middleware active hai toh ye use karein
            bookedBy: req.body.bookedBy 
        });
        await appointment.save();
        res.status(201).json({ 
            success: true,
            message: "Appointment Booked Successfully!", 
            data: appointment 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// // --- GET DAILY SCHEDULE ---
// export const getDailySchedule = async (req, res) => {
//     try {
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         const { role, doctorId } = req.query; 
//         let query = { date: { $gte: today } };

//         if (role === 'doctor' && doctorId) {
//             query.doctor = doctorId;
//         } 

//         const schedule = await Appointment.find(query)
//             .populate('patient') 
//             .populate('doctor', 'name specialization')
//             .populate('bookedBy', 'name')
//             .sort({ date: 1 });
//         res.status(200).json({ success: true, data: schedule });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };







export const getDailySchedule = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const schedule = await Appointment.find({ date: { $gte: today } })
            .populate({
                path: 'patient',
                // 👇 Ye sab se zaroori hye: Patient ke andar jo userId hye, usay bhi populate karo
                populate: { path: 'userId', select: 'name' } 
            }) 
            .populate('doctor', 'name')
            .sort({ date: 1 });

        res.status(200).json({ success: true, data: schedule });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// --- GET ALL PATIENTS ---
export const getAllPatients = async (req, res) => {
    try {
         const patients = await Patient.find({}).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: patients });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// --- UPDATE PATIENT INFO ---
export const updatePatient = async (req, res) => {
    try {
        const updated = await Patient.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        
        if (!updated) {
            return res.status(404).json({ success: false, message: "Patient not found" });
        }

        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// --- UPDATE STATUS ---
export const updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body; 
        const updatedApp = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!updatedApp) {
            return res.status(404).json({ success: false, message: "Appointment not found" });
        }

        res.status(200).json({ 
            success: true, 
            message: `Status updated to ${status}`, 
            data: updatedApp 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// --- CANCEL APPOINTMENT ---
export const cancelAppointment = async (req, res) => {
    try {
        const deleted = await Appointment.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: "Appointment not found" });
        }
        res.status(200).json({ success: true, message: "Appointment cancelled successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// --- LATEST REASON ---
export const getLatestAppointmentReason = async (req, res) => {
    try {
        const { patientId } = req.params;
        const appointment = await Appointment.findOne({ patient: patientId })
            .sort({ createdAt: -1 })
            .select("reason");

        if (!appointment) {
            return res.status(200).json({ success: true, data: { reason: "" } });
        }
        res.status(200).json({ success: true, data: appointment });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- GET BY ID ---
export const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id)
            .populate('patient', 'name phone')
            .populate('doctor', 'name');
        
        if (!appointment) {
            return res.status(404).json({ success: false, message: "Appointment not found" });
        }
        res.status(200).json({ success: true, data: appointment });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// --- UPDATE FULL APPOINTMENT ---
export const updateAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedApp = await Appointment.findByIdAndUpdate(
            id,
            { ...req.body }, 
            { new: true, runValidators: true }
        ).populate('patient doctor');

        if (!updatedApp) {
            return res.status(404).json({ success: false, message: "Appointment not found" });
        }

        res.status(200).json({ 
            success: true, 
            message: "Appointment Updated Successfully!", 
            data: updatedApp 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};