
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from the backend .env file");
}

const ai = new GoogleGenAI({ apiKey });

async function generateBlog({ title, subtitle = "", category = "" }) {
    if (!title || !title.trim()) {
        throw new Error("A blog title is required");
    }

    const prompt = `
Write a complete, informative, engaging blog article using these details:

Blog title: ${title}
Subtitle: ${subtitle || "Create a suitable subtitle"}
Category: ${category || "General"}

CONTENT REQUIREMENTS:
1. Write approximately 800-1000 words.
2. Start with an engaging introduction related to the topic.
3. Organize the article into meaningful sections.
4. Use descriptive H2 headings for main sections.
5. Use H3 headings for relevant subsections.
6. Explain each point clearly with useful details and examples.
7. Use bullet lists or numbered lists wherever they improve readability.
8. Include practical tips or actionable takeaways when relevant.
9. End with a meaningful conclusion.
10. Keep the language simple, natural, professional, and easy to understand.
11. Avoid repeating the same information.
12. Do not invent statistics, research findings, quotations, or facts.
13. Stay focused on the supplied title and topic.

HTML OUTPUT REQUIREMENTS:
- Return valid HTML only.
- Use <h2> for main headings.
- Use <h3> for subheadings.
- Use <p> for paragraphs.
- Use <ul>, <ol>, and <li> for lists.
- Use <strong> for important terms where appropriate.
- Use <blockquote> only when genuinely useful.
- Do not use Markdown.
- Do not wrap the output in triple backticks.
- Do not include <html>, <head>, or <body> tags.
- Do not write introductory phrases such as "Here is your blog".
- Do not include unnecessary decorative symbols.
- Return only the article HTML.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
            temperature: 0.5,
            topP: 0.9,
            maxOutputTokens: 6000,
            systemInstruction: `
You are an experienced professional blog writer and editor.
Your job is to create well-researched, logically structured,
readable blog articles. Prioritize accuracy, clarity,
useful explanations, and natural writing.
Follow the requested HTML format strictly.
`
        }
    });

    const content = response.text;

    if (!content || !content.trim()) {
        throw new Error("Gemini returned empty content");
    }

    // Remove accidental Markdown code fences, if any.
    return content
        .replace(/^```(?:html)?\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();
}

export default generateBlog;
