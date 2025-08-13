import { streamText } from "ai";
import { openRouter } from "../lib/ai";


export default {
  async generateRecipe(prompt: string) {
    const result = streamText({
      // model to use - this model is free but there are an amount of credits required on openrouter to keep it working. The credits however are not used
      model: openRouter("openai/gpt-oss-20b:free"),
      // actual prompt
      prompt: `${prompt}`,
      // initial conditions, set of rules you want to apply to the AI
      system: "You are a chatbot that answers questions about cici. She is a full stack programmer and a good friend of tom living in minnesota.",
      // creativeness of the AI --> 1 is most creative, 0 is least creative
      temperature: 0.7,
    });

    return result.textStream
  },
};
