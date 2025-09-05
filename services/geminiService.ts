
import { GoogleGenAI, Type } from "@google/genai";
import type { AndroidCode } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const conversionSchema = {
    type: Type.OBJECT,
    properties: {
        kotlin: {
            type: Type.STRING,
            description: "The complete source code for the MainActivity.kt file.",
        },
        xml: {
            type: Type.STRING,
            description: "The complete source code for the activity_main.xml layout file.",
        },
    },
    required: ["kotlin", "xml"],
};

export async function convertPythonToAndroid(pythonCode: string): Promise<AndroidCode> {
    const prompt = `
You are an expert Android developer specializing in converting Python scripts into functional Android applications using Kotlin and XML layouts. Your task is to take the following Python code and generate the corresponding Android project files.

The user's Python code is:
---
${pythonCode}
---

Please provide the output in a single JSON object that strictly adheres to the provided schema.
- The "kotlin" key should contain the complete source code for the main \`MainActivity.kt\` file.
- The "xml" key should contain the complete source code for the main layout file, \`activity_main.xml\`.

Focus on replicating the core logic of the Python script. If the Python script involves UI elements (like \`print\` for output or \`input\` for user input), create a simple corresponding UI in the XML layout with TextViews for output and EditTexts for input, and wire them up in the Kotlin code. Assume a basic Android app structure. Do not include Gradle files, manifests, or other boilerplate.
`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: conversionSchema,
            },
        });
        
        const jsonString = response.text;
        
        if (!jsonString) {
             throw new Error("AI returned an empty response.");
        }

        const parsedJson = JSON.parse(jsonString);

        if (typeof parsedJson.kotlin === 'string' && typeof parsedJson.xml === 'string') {
            return parsedJson as AndroidCode;
        } else {
            throw new Error("AI response did not match the expected format.");
        }

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a valid response from the AI model.");
    }
}
