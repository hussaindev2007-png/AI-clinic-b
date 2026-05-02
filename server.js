
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import mongoose from "mongoose";
// import adminRoutes from "./routes/adminRoutes.js";
// import authRoutes from "./routes/authRoutes.js";
// import patientRoutes from "./Routes/patientRoutes.js"; 
// import doctorRoutes from "./routes/doctorRoutes.js";
// import aiRoutes from "./Routes/aiRoutes.js";

// dotenv.config();
// const app = express();
// const PORT = process.env.PORT ; 
// app.use(cors());
// app.use(express.json());


// app.use("/api/admin", adminRoutes);
// app.use("/api/auth", authRoutes);
// app.use("/api/patients", patientRoutes);
// app.use("/api/doctor", doctorRoutes);

// app.use("/api/ai", aiRoutes);



// app.get("/", (req, res) => {
//     res.send(`Server running on port ${PORT}`);
// });

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log(" MongoDB Connected Successfully");
//     app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
//   })
//   .catch((err) => console.log(" DB Error:", err.message));






















import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

// Route Imports
import adminRoutes from "./Routes/adminRoutes.js";
import authRoutes from "./Routes/authRoutes.js";
import patientRoutes from "./Routes/patientRoutes.js";
import doctorRoutes from "./Routes/doctorRoutes.js";
import aiRoutes from "./Routes/aiRoutes.js"; 
import receptionistRoutes from './Routes/receptionistRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000; 


const allowedOrigins = [
  "http://localhost:5173", // Local development ke liye hamesha rakhein
  process.env.CLIENT_URL   // Ye Render ke environment variables se aaye ga
];

app.use(cors({
  origin: function (origin, callback) {
    // !origin check zaroori hai taaki Postman ya mobile apps block na hon
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("CORS block: Origin not allowed by setup"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true
}));
app.use(express.json());

// app.use("/api/admin", adminRoutes);
// app.use("/api/auth", authRoutes);
// app.use("/api/patients", patientRoutes);
// app.use("/api/doctor", doctorRoutes);
// app.use("/api/ai", aiRoutes);
// app.use('/api/receptionist', receptionistRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/patients", patientRoutes);      // Global patient routes
app.use("/api/doctor", doctorRoutes);        // Doctor specific actions
app.use("/api/receptionist", receptionistRoutes); // Receptionist specific actions
app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
    res.send(`Server running on port ${PORT}`);
});


mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB Connection Error:", err.message);
    process.exit(1); // Connection fail hone par process exit kar dega
  });