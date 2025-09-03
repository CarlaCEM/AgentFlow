import Fastify from "fastify";
import chatRoute from "./routes/chat";
import { logger } from "./utils/logger";

const app = Fastify({ logger: false });

app.register(chatRoute, { prefix: "/api" });

// error handler global
app.setErrorHandler((err, req, reply) => {
  logger.error({
    msg: err.message,
    path: req.url,
    stack: err.stack
  });
  reply.status(500).send({ error: "Internal server error" });
});

const port = process.env.PORT || 8000;
app.listen({ port: Number(port), host: "localhost" })
  .then(() => logger.info({ port }, "Backend is running"));
