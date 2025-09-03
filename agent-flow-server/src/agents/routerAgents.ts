import { calculatorAgent } from "./calculatorAgent";
import { faqAgent } from "./faqAgent";
import { smallTalkAgent } from "./smallTaskAgent";

interface RouteMessageInput {
  message: string;
  user_id: string;
  conversation_id: string;
}

interface AgentResponse {
  result: string;
  sourceAgentResponse?: any;
  workflow: { agent: string; decision: string }[];
}

export async function routeMessage({
  message,
  user_id,
  conversation_id
}: RouteMessageInput): Promise<AgentResponse> {
  const workflow: { agent: string; decision: string }[] = [];

  let result = "";
  let sourceAgentResponse: any;

  if (/\b(how|what|why|quando|como|porque)\b/i.test(message)) {
    workflow.push({ agent: "RouterAgent", decision: "faqAgent" });
    sourceAgentResponse = await faqAgent(message);
    result = sourceAgentResponse;

  } else if (/^[\d\s\+\-\*\/\(\)\.]+$/.test(message) && /\d/.test(message)) {
    workflow.push({ agent: "RouterAgent", decision: "calculatorAgent" });
    sourceAgentResponse = await calculatorAgent(message);
    result = sourceAgentResponse;

  } else {
    workflow.push({ agent: "RouterAgent", decision: "smallTalkAgent" });
    sourceAgentResponse = await smallTalkAgent(message);
    result = sourceAgentResponse;
  }


  return {
    result,
    sourceAgentResponse,
    workflow
  };
}
