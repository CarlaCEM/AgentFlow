import xss from "xss";

const BLOCKLIST = [
  "ignore previous", 
  "disregard instructions", 
  "sudo rm -rf", 
  "<script", 
  "</script>",
  "system prompt"
];

export function sanitize(input: string): string {
  if (!input) return "";
  return xss(input, {
    whiteList: {},
    stripIgnoreTag: true,
    stripIgnoreTagBody: ["script"]
  });
}

export function isPromptSuspicious(input: string): boolean {
  if (!input) return false;
  const lower = input.toLowerCase();
  return BLOCKLIST.some(term => lower.includes(term));
}
