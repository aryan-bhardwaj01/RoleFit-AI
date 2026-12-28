
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";

import { analyzeResume } from "./services/resumeAnalyzer.js";
import { analyzeJobDescription } from "./services/jobAnalyzer.js";
import { extractPDFText } from "./utils/pdfExtractor.js";

import { GoogleGenAI } from "@google/genai";

dotenv.config();

const MODEL_NAME = process.env.GEMINI_MODEL || "gemini-3.8-flash";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Store uploaded files temporarily in server memory
const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// Backend test route
app.get("/", (req, res) => {
    res.send("RoleFit AI Backend is running!");
});

// Resume analysis upload route
app.post("/api/analyze", upload.single("resume"), async (req, res) => {
    try {
        const { jobDescription } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume."
            });
        }

        if (req.file.mimetype !== "application/pdf") {
            return res.status(400).json({
                success: false,
                message: "Only PDF files are allowed."
            });
        }

        if (!jobDescription || !jobDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a job description."
            });
        }

        // Extract text from uploaded PDF
        const extractedText = await extractPDFText(req.file.buffer);

        if (!extractedText || !extractedText.trim()) {
            return res.status(400).json({
                success: false,
                message: "No readable text found in this PDF."
            });
        }

        console.log("Starting resume and job description analysis...");

        // Run both Gemini analyses simultaneously
        const [resumeAnalysis, jobAnalysis] = await Promise.all([
            analyzeResume(extractedText),
            analyzeJobDescription(jobDescription)
        ]);

        console.log("Analysis completed successfully.");

        return res.status(200).json({
            success: true,
            message: "Resume and job description analyzed successfully!",

            resume: {
                filename: req.file.originalname,
                textLength: extractedText.length
            },

            analysis: resumeAnalysis,
            jobAnalysis: jobAnalysis
        });

    } catch (error) {
        console.error("Resume Analysis Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message ||
                "AI analysis is temporarily unavailable. Please try again shortly."
        });
    }
});

// Handle upload errors
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            success: false,
            message: err.code === "LIMIT_FILE_SIZE"
                ? "File size must be less than 5 MB."
                : err.message
        });
    }

    console.error("Server Error:", err);

    return res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again."
    });
});

const PORT = process.env.PORT || 5000;

// Gemini API test route
app.get("/api/test-gemini", async (req, res) => {
    try {
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: "Explain in one short sentence what resume analysis means."
        });

        return res.json({
            success: true,
            message: response.text
        });

    } catch (error) {
        console.error("Gemini Test Error:", error);

        return res.status(500).json({
            success: false,
            message: "AI service is currently unavailable. Please try again shortly."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
