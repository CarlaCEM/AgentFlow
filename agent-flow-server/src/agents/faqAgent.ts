const faqDatabase: Record<string, string> = {
  "what is your name": "I am AgentFlow 🤖",
  "how are you": "I'm doing great, thanks!",
  "como funciona": "Funciona através de múltiplos agentes especializados."
};

export async function faqAgent(input: string): Promise<string> {
  const lower = input.toLowerCase();
  const found = Object.keys(faqDatabase).find(key => lower.includes(key));
  return found ? faqDatabase[found] : "I don't know the answer to that.";
}
