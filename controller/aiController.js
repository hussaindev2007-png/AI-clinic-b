import Groq from "groq-sdk";
import DiagnosisLog from "../Models/DiagnosisLog.js";
import dotenv from "dotenv";

// 1. Forcefully load .env (detailed check)
dotenv.config();

// --- DEBUG LOGGING START ---

// --- DEBUG LOGGING END ---

const groq = new Groq({ 
    apiKey: process.env.GROQ_API_KEY || "" // Empty string fallback to catch error in try-catch
});

const SYSTEM_PROMPT = `You are a Medical AI. Analyze symptoms and return ONLY a JSON object.
Strictly follow this JSON format:
{
  "diagnosis": "Clinical name",
  "riskLevel": "Low" | "Moderate" | "High",
  "aiSummary": "One sentence explanation",
  "suggestedTests": ["Test 1"],
  "medicines": [{ "name": "Med", "dosage": "1-0-1", "duration": "5 days", "instruction": "After Meal", "medType": "Tablet" }],
  "advice": "Lifestyle tips"
}`;

export const analyzeSymptoms = async (req, res) => {
  try {
    const { patientId, symptoms, age, gender } = req.body;

    // Log the request coming from frontend
   

    if (!symptoms) return res.status(400).json({ success: false, message: "Symptoms missing!" });

    if (!process.env.GROQ_API_KEY) {
        throw new Error("GROQ_API_KEY is not defined in the server environment!");
    }

    // 1. Get AI Response
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Patient: ${age}yr ${gender}. Symptoms: ${symptoms}.` }
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
      temperature: 0.1,
    });

    const aiContent = completion.choices[0]?.message?.content;
    
    const aiData = JSON.parse(aiContent || "{}");

    // 2. Save to Database
    let savedLog = null;
    if (patientId) {
      // req.user check for extra safety
      const doctorId = req.user?._id || req.user?.id;
      
      savedLog = await DiagnosisLog.create({
        patientId,
        doctorId: doctorId,
        symptoms,
        diagnosis: aiData.diagnosis || "Undetermined",
        riskLevel: ["Low", "Moderate", "High"].includes(aiData.riskLevel) ? aiData.riskLevel : "Low",
        aiSummary: aiData.aiSummary,
        suggestedTests: aiData.suggestedTests || [],
        medicines: aiData.medicines || [],
        advice: aiData.advice
      });
      
    }

    res.json({ success: true, data: aiData, logId: savedLog?._id });

  } catch (err) {
    // --- DETAILED ERROR LOGGING ---
    console.error("********** AI CONTROLLER ERROR **********");
    console.error("Error Message:", err.message);
    if (err.response) {
        console.error("API Response Error:", err.response.data);
    }
    console.error("Stack Trace:", err.stack);
    console.error("*****************************************");
    
    res.status(500).json({ 
        success: false, 
        message: "AI processing failed", 
        error: err.message 
    });
  }
};