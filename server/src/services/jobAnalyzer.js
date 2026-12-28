
import { GoogleGenAI } from "@google/genai";
import { generateWithRetry } from "./geminiRequest.js";

export async function analyzeJobDescription(jobDescription) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });

    const prompt = `
You are an expert job description analysis system.

Analyze the job description provided below.

Extract the skills required for the job.

Separate them into two categories:

1. Required Skills: Skills explicitly mentioned as required, essential, or necessary.
2. Preferred Skills: Skills described as preferred, optional, desirable, or a bonus.

Rules:
- Extract only skills mentioned in the job description.
- Do not invent skills.
- Avoid duplicate skills.
- Include technical skills, programming languages, frameworks,
  databases, tools, and relevant technical concepts.
- Do not include soft skills in these arrays.
- Return valid JSON only.
- Do not include Markdown code fences.

Use this exact JSON structure:

{
    "requiredSkills": [],
    "preferredSkills": []
}

JOB DESCRIPTION:
${jobDescription}
`;

    return await generateWithRetry(ai, prompt);
}
