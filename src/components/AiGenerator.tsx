import { useState } from "react";
import aiService from "../services/ai-service";
import MarkdownWrapper from "./MarkdownWrapper";

export default function GenerateAI() {
  const [response, setResponse] = useState<string>("");

  const generateRecipe = async (prompt: string) => {
    try {
      const result = await aiService.generateRecipe(prompt);
      // create the streaming effect in the ui
      for await (const textPart of result) {
        setResponse((prev) => prev + textPart);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResponse("");
    const formData = new FormData(e.currentTarget);
    const prompt = formData.get("prompt") as string;
    if (prompt.trim() === "") {
      generateRecipe(prompt);
    } else {
      generateRecipe(prompt);
    }
  };
  return (
    <>
      <h1>Ask questions about cici</h1>
      <div>
        <form onSubmit={onSubmit}>
          <div>
            <input
              name="prompt"
              id="prompt"
              placeholder="Ask questions about cici"
            />
            <button type="submit" aria-label="Generate">
              Generate
            </button>
          </div>
          {response && <MarkdownWrapper children={response} />}
        </form>
      </div>
    </>
  );
}
