import { evaluate } from "mathjs";

export async function calculatorAgent(input: string): Promise<string> {
  try {
    const result = evaluate(input);
    return `The result is ${result}`;
  } catch (err) {
    return "Sorry, I couldn't calculate that.";
  }
}
