
import { GoogleGenAI } from "@google/genai";
import { generateWithRetry } from "./geminiRequest.js";

export async function analyzeResume(resumeText) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });

    const prompt = `
You are an expert resume information extraction system.

Carefully analyze the complete resume text provided below.

Extract the following information accurately:

1. Technical skills
2. Soft skills
3. Education
4. Projects
5. Work experience
6. Certifications

IMPORTANT EXTRACTION RULES:

GENERAL:
- Extract information only when supported by the resume.
- Never invent, assume, or generate missing information.
- Preserve the original meaning of the resume.
- Do not omit information simply because it appears in an unusual format.
- Avoid duplicate entries.
- Return valid JSON only.
- Do not include Markdown code fences.

TECHNICAL SKILLS:
- Extract programming languages, frameworks, databases, tools, and technologies.
- Use clear and recognizable skill names.

SOFT SKILLS:
- Extract explicitly mentioned interpersonal and professional skills.
- Do not classify technical skills as soft skills.

EDUCATION:
- Extract every educational qualification.
- Include degree, institution, duration, and CGPA or percentage.
- Look carefully for CGPA, GPA, percentage, and academic scores.
- Do not confuse graduation year with CGPA.
- If a field is missing, use an empty string.

PROJECTS:
- Extract every project mentioned in the resume.
- Identify the actual project title from headings or nearby text.
- Do not use generic titles such as "Project 1" unless that is the actual title.
- Extract project descriptions as separate details.
- Include technologies only when explicitly mentioned.
- Do not discard a project just because its title and description appear on separate lines.

WORK EXPERIENCE:
- Extract internships, employment, and relevant professional experience.
- Include role, company, duration, and responsibilities.
- Extract each responsibility as a separate item.
- Do not mistake project work for employment.

CERTIFICATIONS:
- Extract certification names.
- Do not invent issuing organizations or credentials.

USE THIS EXACT JSON STRUCTURE:

{
    "technicalSkills": [],
    "softSkills": [],
    "education": [
        {
            "degree": "",
            "institution": "",
            "duration": "",
            "cgpa": ""
        }
    ],
    "projects": [
        {
            "title": "",
            "details": []
        }
    ],
    "experience": [
        {
            "role": "",
            "company": "",
            "duration": "",
            "responsibilities": []
        }
    ],
    "certifications": []
}

If a category contains no information, return an empty array.

If an individual field is unavailable, return an empty string or empty array as appropriate.

RESUME TEXT:
${resumeText}
`;

    const result = await generateWithRetry(ai, prompt);

    return {
        technicalSkills: result.technicalSkills || [],
        softSkills: result.softSkills || [],
        education: result.education || [],
        projects: result.projects || [],
        experience: result.experience || [],
        certifications: result.certifications || []
    };
}
