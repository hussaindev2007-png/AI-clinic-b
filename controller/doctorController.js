// import Prescription from "../models/Prescription.js";
// import Appointment from "../models/Appointment.js";
// import Patient from "../models/Patient.js";

// // @desc    Get Doctor's Active Queue
// // @route   GET /api/doctor/my-patients
// export const getMyPatients = async (req, res) => {
//     try {
//         const doctorId = req.user._id || req.user.id;

//         const appointments = await Appointment.find({ 
//             doctor: doctorId, 
//             status: "Scheduled" 
//         }).populate("patient");

//         if (!appointments || appointments.length === 0) {
//             return res.status(200).json({
//                 success: true,
//                 count: 0,
//                 data: [],
//                 message: "No pending appointments found."
//             });
//         }

//         const patients = appointments.map(appt => ({
//             ...appt.patient._doc,
//             appointmentId: appt._id,
//             reason: appt.reason,
//             date: appt.date
//         }));

//         res.status(200).json({ success: true, count: patients.length, data: patients });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Database Error: " + err.message });
//     }
// };

// // @desc    Add Prescription & Complete Appointment
// // @route   POST /api/doctor/add
// export const addPrescription = async (req, res) => {
//     try {
//         const { 
//             patientId, appointmentId, symptoms, diagnosis, medicines, 
//             advice, suggestedTests, aiSummary, riskLevel 
//         } = req.body;

//         const doctorId = req.user._id || req.user.id;

//         if (!appointmentId) {
//             return res.status(400).json({ success: false, message: "Appointment ID is required" });
//         }

//         const existingPrescription = await Prescription.findOne({ appointmentId });
//         if (existingPrescription) {
//             return res.status(400).json({ success: false, message: "Prescription already exists" });
//         }

//         const prescription = await Prescription.create({
//             appointmentId, patientId, doctorId, symptoms, diagnosis,
//             medicines: medicines || [],
//             advice, suggestedTests: suggestedTests || [],
//             aiSummary: aiSummary || "",
//             riskLevel: riskLevel || "Low"
//         });

//         await Appointment.findByIdAndUpdate(appointmentId, { status: "Completed" });

//         res.status(201).json({ success: true, message: "Prescription added successfully", data: prescription });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Error: " + err.message });
//     }
// };

// // @desc    Get Patient History
// // @route   GET /api/doctor/patient-history/:id
// export const getPatientHistory = async (req, res) => {
//     try {
//         const history = await Prescription.find({ patientId: req.params.id })
//             .populate("doctorId", "name")
//             .sort({ createdAt: -1 }); 

//         res.json({ success: true, count: history.length, history });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Error: " + err.message });
//     }
// };















// updated




// import Prescription from "../models/Prescription.js";
// import Appointment from "../models/Appointment.js";
// import Patient from "../models/Patient.js";

// // @desc    Get Doctor's Active Queue (Only Scheduled)
// // @route   GET /api/doctor/my-patients
// export const getMyPatients = async (req, res) => {
//     try {
//         const doctorId = req.user._id || req.user.id;

//         // Sirf woh patients jo abhi tak check nahi huye
//         const appointments = await Appointment.find({ 
//             doctor: doctorId, 
//             status: "Scheduled" 
//         }).populate("patient");

//         if (!appointments || appointments.length === 0) {
//             return res.status(200).json({ success: true, count: 0, data: [] });
//         }

//         const patients = appointments.map(appt => ({
//             ...appt.patient._doc,
//             appointmentId: appt._id,
//             reason: appt.reason,
//             date: appt.date
//         }));

//         res.status(200).json({ success: true, count: patients.length, data: patients });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Database Error: " + err.message });
//     }
// };

// // @desc    Get Doctor's Completed Cases (For Medical History Page)
// // @route   GET /api/doctor/medical-history
// export const getMedicalHistory = async (req, res) => {
//     try {
//         const doctorId = req.user._id || req.user.id;

//         // Woh appointments jo check ho chuki hain (Status: Completed)
//         const appointments = await Appointment.find({ 
//             doctor: doctorId, 
//             status: "Completed" 
//         }).populate("patient");

//         const patients = appointments.map(appt => ({
//             ...appt.patient._doc,
//             appointmentId: appt._id,
//             status: appt.status,
//             date: appt.date
//         }));

//         res.status(200).json({ success: true, count: patients.length, data: patients });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Error fetching history: " + err.message });
//     }
// };

// // @desc    Add Prescription & Complete Appointment
// // @route   POST /api/doctor/add
// export const addPrescription = async (req, res) => {
//     try {
//         const { 
//             patientId, appointmentId, symptoms, diagnosis, medicines, 
//             advice, suggestedTests, aiSummary, riskLevel 
//         } = req.body;

//         const doctorId = req.user._id || req.user.id;

//         if (!appointmentId) {
//             return res.status(400).json({ success: false, message: "Appointment ID is required" });
//         }

//         const existingPrescription = await Prescription.findOne({ appointmentId });
//         if (existingPrescription) {
//             return res.status(400).json({ success: false, message: "Prescription already exists" });
//         }

//         const prescription = await Prescription.create({
//             appointmentId, patientId, doctorId, symptoms, diagnosis,
//             medicines: medicines || [],
//             advice, suggestedTests: suggestedTests || [],
//             aiSummary: aiSummary || "",
//             riskLevel: riskLevel || "Low"
//         });

//         // Status "Scheduled" se "Completed" ho jayega, ab ye Medical History mein nazar ayega
//         await Appointment.findByIdAndUpdate(appointmentId, { status: "Completed" });

//         res.status(201).json({ success: true, message: "Prescription added successfully", data: prescription });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Error: " + err.message });
//     }
// };

// // @desc    Get Detailed History of a Single Patient
// export const getPatientHistory = async (req, res) => {
//     try {
//         const history = await Prescription.find({ patientId: req.params.id })
//             .populate("doctorId", "name")
//             .sort({ createdAt: -1 });

//         res.json({ success: true, count: history.length, history });
//     } catch (err) {
//         res.status(500).json({ success: false, message: "Error: " + err.message });
//     }
// };















    import Prescription from "../Models/Prescription.js";
    import Appointment from "../Models/Appointment.js";
    import Patient from "../Models/Patient.js";

// @desc    Get Doctor's Active Queue (Only Scheduled)
export const getMyPatients = async (req, res) => {
    console.log("--- Fetching My Patients Queue ---");
    try {
        const doctorId = req.user._id || req.user.id;
        console.log("Doctor ID:", doctorId);

        // Populate patient aur patient ke andar jo userId hye wahan se name uthao
        const appointments = await Appointment.find({ 
            doctor: doctorId, 
            status: "Scheduled" 
        }).populate({
            path: 'patient',
            populate: { path: 'userId', select: 'name email' } // User model se details
        });

        console.log(`Found ${appointments.length} appointments`);

        if (!appointments || appointments.length === 0) {
            return res.status(200).json({ success: true, count: 0, data: [] });
        }

        const patients = appointments.map((appt, index) => {
            // SAFE CHECK: Agar patient object null hye toh crash na ho
            if (!appt.patient) {
                console.error(`Error at index ${index}: Patient object is null for appt ${appt._id}`);
                return null; 
            }

            return {
                ...appt.patient._doc,
                // Name handle karne ke liye multiple checks
                name: appt.patient.name || (appt.patient.userId && appt.patient.userId.name) || "Unknown Patient",
                appointmentId: appt._id,
                reason: appt.reason,
                date: appt.date
            };
        }).filter(item => item !== null); // Khali items nikal do

        res.status(200).json({ success: true, count: patients.length, data: patients });
    } catch (err) {
        console.error("CRITICAL ERROR in getMyPatients:", err.message);
        res.status(500).json({ 
            success: false, 
            message: "Database Error: " + err.message,
            stack: process.env.NODE_ENV === 'development' ? err.stack : {} 
        });
    }
};

// @desc    Get Doctor's Completed Cases
export const getMedicalHistory = async (req, res) => {
    console.log("--- Fetching Medical History ---");
    try {
        const doctorId = req.user._id || req.user.id;

        const appointments = await Appointment.find({ 
            doctor: doctorId, 
            status: "Completed" 
        }).populate({
            path: 'patient',
            populate: { path: 'userId', select: 'name' }
        });

        const patients = appointments.map(appt => {
            if (!appt.patient) return null;
            return {
                ...appt.patient._doc,
                name: appt.patient.name || (appt.patient.userId && appt.patient.userId.name) || "Unknown Patient",
                appointmentId: appt._id,
                status: appt.status,
                date: appt.date
            };
        }).filter(item => item !== null);

        res.status(200).json({ success: true, count: patients.length, data: patients });
    } catch (err) {
        console.error("ERROR in getMedicalHistory:", err.message);
        res.status(500).json({ success: false, message: "Error fetching history: " + err.message });
    }
};

// @desc    Add Prescription & Complete Appointment
export const addPrescription = async (req, res) => {
    console.log("--- Adding New Prescription ---");
    try {
        const { 
            patientId, appointmentId, symptoms, diagnosis, medicines, 
            advice, suggestedTests, aiSummary, riskLevel 
        } = req.body;

        console.log("Request Body Data:", { appointmentId, patientId });

        const doctorId = req.user._id || req.user.id;

        if (!appointmentId) {
            return res.status(400).json({ success: false, message: "Appointment ID is required" });
        }

        const existingPrescription = await Prescription.findOne({ appointmentId });
        if (existingPrescription) {
            console.warn("Conflict: Prescription already exists for this appointment.");
            return res.status(400).json({ success: false, message: "Prescription already exists" });
        }

        const prescription = await Prescription.create({
            appointmentId, patientId, doctorId, symptoms, diagnosis,
            medicines: medicines || [],
            advice, suggestedTests: suggestedTests || [],
            aiSummary: aiSummary || "",
            riskLevel: riskLevel || "Low"
        });

        // Status update logic
        await Appointment.findByIdAndUpdate(appointmentId, { status: "Completed" });
        console.log("Appointment marked as COMPLETED");

        res.status(201).json({ success: true, message: "Prescription added successfully", data: prescription });
    } catch (err) {
        console.error("ERROR in addPrescription:", err.message);
        res.status(500).json({ success: false, message: "Error: " + err.message });
    }
};

// @desc    Get Detailed History of a Single Patient
export const getPatientHistory = async (req, res) => {
    try {
        console.log("Fetching History for Patient ID:", req.params.id);
        const history = await Prescription.find({ patientId: req.params.id })
            .populate("doctorId", "name")
            .sort({ createdAt: -1 });

        res.json({ success: true, count: history.length, history });
    } catch (err) {
        console.error("ERROR in getPatientHistory:", err.message);
        res.status(500).json({ success: false, message: "Error: " + err.message });
    }
};