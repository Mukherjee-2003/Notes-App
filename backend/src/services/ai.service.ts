import dotenv from "dotenv";
dotenv.config();
import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.AI_API_KEY,
});

const summarizeNote = async (text: string): Promise<string> => {
    const completion = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
            {
                role: "system",
                content:
                    "You are an expert note-summarizing assistant. Format your response using markdown. Provide a brief 2-sentence overview, followed by a bulleted list of key takeaways, and a separate bulleted list for action items/deadlines. Be concise and eliminate fluff.",
            },
            {
                role: "user",
                content: `Summarize the following note:\n\n${text}`,
            },
        ],
    });

    const summary = completion.choices[0]?.message?.content;

    if (!summary) {
        throw new Error("AI failed to generate a summary");
    }

    return summary;
};

export default summarizeNote;
