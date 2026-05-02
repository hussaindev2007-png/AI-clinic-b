import User from "../Models/User.js";
import jwt from "jsonwebtoken";


const generateToken = (id, role) => {
  return jwt.sign(
    { id, role }, 
    process.env.JWT_ACCESS_SECRET, 
    { expiresIn: "1d" }
  );
};


// export const register = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

    
//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

    
//     const user = await User.create({
//       name,
//       email,
//       password,
//       role: role || "patient" 
//     });

  
//     const token = generateToken(user._id, user.role);

//     res.status(201).json({
//       success: true,
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role
//       }
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


























export const register = async (req, res) => {
 try {
    // 1. Secret Query Check
    const { secret } = req.query; // URL se query nikalna
    const ADMIN_REG_SECRET = process.env.ADMIN_REGISTRATION_SECRET; // .env se secret lena

    if (!secret || secret !== ADMIN_REG_SECRET) {
      return res.status(403).json({ 
        success: false, 
        message: "Access Denied: Registration is locked for public." 
      });
    }

  const { name, email, password, role } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
   return res.status(400).json({ message: "User already exists" });
  }

  const user = await User.create({
   name,
   email,
   password,
   role: role || "patient" 
  });

  const token = generateToken(user._id, user.role);

  res.status(201).json({
   success: true,
   token,
   user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
   }
  });
 } catch (err) {
  res.status(500).json({ message: err.message });
 }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.comparePassword(password))) {
      res.json({
        success: true,
        token: generateToken(user._id, user.role),
        user: { id: user._id, name: user.name, role: user.role }
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};







// export const register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body; // Role yahan se hata diya security ke liye

//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const user = await User.create({
//       name,
//       email,
//       password,
//       role: "patient" // Hamesha patient hi banega
//     });

//     const token = generateToken(user._id, user.role);

//     res.status(201).json({
//       success: true,
//       token,
//       user: { id: user._id, name: user.name, email: user.email, role: user.role }
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };