export async function smallTalkAgent(input: string): Promise<string> {
  const responses = [
    "Interesting! Tell me more.",
    "Hmm, I see.",
    "That's cool 😎",
    "Can you explain that further?"
  ];
  return responses[Math.floor(Math.random() * responses.length)];
}
