
const MODEL_NAME = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function isTemporaryError(error) {
    const status = Number(error?.status || error?.code);

    const message = String(error?.message || "").toUpperCase();

    return (
        [429, 500, 502, 503, 504].includes(status) ||
        message.includes("UNAVAILABLE") ||
        message.includes("OVERLOADED") ||
        message.includes("RESOURCE_EXHAUSTED") ||
        message.includes("DEADLINE_EXCEEDED")
    );
}

export async function generateWithRetry(ai, prompt) {
    const maxRetries = 3;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            const response = await ai.models.generateContent({
                model: MODEL_NAME,
                contents: prompt,
                config: {
                    responseMimeType: "application/json"
                }
            });

            if (!response.text) {
                throw new Error("Gemini returned an empty response.");
            }

            return JSON.parse(response.text);

        } catch (error) {
            console.error(
                `Gemini attempt ${attempt + 1} failed:`,
                error.message
            );

            if (!isTemporaryError(error) || attempt === maxRetries) {
                if (isTemporaryError(error)) {
                    throw new Error(
                        "Gemini is temporarily unavailable. Please try again later."
                    );
                }

                if (error instanceof SyntaxError) {
                    throw new Error(
                        "AI analysis is temporarily unavailable due to high demand. Please try again shortly."
                    );
                }

                throw error;
            }

            const waitTime = 1000 * Math.pow(2, attempt);

            console.log(`Retrying Gemini in ${waitTime / 1000} seconds...`);

            await delay(waitTime);
        }
    }
}
