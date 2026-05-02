import User from "../Models/User.js";

// @desc    Add New Doctor
export const addDoctor = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const doctor = await User.create({
      name,
      email,
      password,
      role: "doctor"
    });

    res.status(201).json({ 
      success: true,
      message: "Doctor created successfully", 
      doctor: { id: doctor._id, name: doctor.name, email: doctor.email } 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get System Stats


// @desc    Get All Doctors List
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select("name email _id");
    res.json({ success: true, data: doctors }); 
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};



// @desc    Get System Stats
export const getStats = async (req, res) => {
  try {
    // Basic counts parallel mein fetch karein performance ke liye
    const [doctorCount, patientCount, staffCount] = await Promise.all([
      User.countDocuments({ role: "doctor" }),
      User.countDocuments({ role: "patient" }),
      User.countDocuments({ role: "receptionist" })
    ]);

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    // Simple Aggregation Pipeline
    const weeklyTrends = await User.aggregate([
      {
        $match: {
          role: "patient",
          createdAt: { $gte: sevenDaysAgo }
        }
      },
      {
        $group: {
          // Date format ko asan rakhein
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // Recharts ke liye formatting (Day names nikalna)
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const formattedTrends = weeklyTrends.map(item => ({
      name: days[new Date(item._id).getDay()],
      patients: item.count
    }));

    res.status(200).json({
      success: true,
      data: {
        doctors: doctorCount || 0,
        patients: patientCount || 0,
        staff: staffCount || 0,
        trends: formattedTrends || []
      }
    });
  } catch (err) {
    console.error("Backend Stats Error:", err);
    res.status(500).json({ success: false, message: "Stats fetch failed: " + err.message });
  }
};



// @desc    Add New Staff (Doctor or Receptionist)
export const addStaff = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Role validation taake koi ghalat role na daal de
    const validRoles = ["doctor", "receptionist"];
    if (!validRoles.includes(role?.toLowerCase())) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid role. Please select Doctor or Receptionist." 
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const newUser = await User.create({
      name,
      email,
      password,
      role: role.toLowerCase()
    });

    res.status(201).json({ 
      success: true,
      message: `${role.charAt(0).toUpperCase() + role.slice(1)} created successfully`, 
      data: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role } 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get All Receptionists List
export const getAllReceptionists = async (req, res) => {
  try {
    const staff = await User.find({ role: "receptionist" }).select("name email _id");
    res.json({ success: true, data: staff }); 
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};



// @desc    Update Staff Member (Doctor or Receptionist)
export const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;

    // Pehle check karein ke user exist karta hai ya nahi
    let user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "Staff member not found" });
    }

    // Sirf wahi fields update karein jo bahi ne bheji hain
    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = password; // Hashing middleware automatically handle kar lega

    await user.save();

    res.status(200).json({
      success: true,
      message: "Staff member updated successfully",
      data: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Delete Staff Member
export const deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ success: false, message: "Staff member not found" });
    }

    res.status(200).json({
      success: true,
      message: `${user.role.charAt(0).toUpperCase() + user.role.slice(1)} deleted successfully`
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// import User from "../Models/User.js";

// // @desc    Add New Doctor
// export const addDoctor = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ success: false, message: "Email already exists" });
//     }

//     const doctor = await User.create({
//       name,
//       email,
//       password,
//       role: "doctor"
//     });

//     res.status(201).json({ 
//       success: true,
//       message: "Doctor created successfully", 
//       doctor: { id: doctor._id, name: doctor.name, email: doctor.email } 
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // @desc    Get System Stats & Weekly Trends for Analytics

// // @desc    Get All Doctors List
// export const getAllDoctors = async (req, res) => {
//   try {
//     const doctors = await User.find({ role: "doctor" }).select("name email _id");
//     res.json({ success: true, data: doctors }); 
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };