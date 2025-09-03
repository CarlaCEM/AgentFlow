import { FastifyInstance } from "fastify";
import { sanitize, isPromptSuspicious } from "../utils/security";
import { routeMessage } from "../agents/routerAgents";
import { logger } from "../utils/logger";
import { redisService } from "../services/redis";

export default async function chatRoute(app: FastifyInstance) {
  app.post("/chat", async (req, reply) => {
    const { message, user_id, conversation_id } = req.body as any;
    const clean = sanitize(message);

    const history = (await redisService.get<any[]>(`conversation:${conversation_id}`)) || [];
    history.push({ sender: "user", message, timestamp: new Date().toISOString() });
    await redisService.set(`conversation:${conversation_id}`, history, 3600);

    if (isPromptSuspicious(clean)) {
      return reply.status(400).send({ error: "Suspicious input blocked." });
    }

    const { result, sourceAgentResponse, workflow } = await routeMessage({
      message: clean,
      user_id,
      conversation_id
    });

    logger.info({
      agent: "RouterAgent",
      conversation_id,
      user_id,
      decision: workflow.find(w => w.agent === "RouterAgent")?.decision
    });

    return reply.send({
      response: result,
      source_agent_response: sourceAgentResponse,
      agent_workflow: workflow
    });
  });
}
