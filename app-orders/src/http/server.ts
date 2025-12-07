import "@opentelemetry/auto-instrumentations-node/register";

import { fastify } from "fastify";
import { randomUUID } from "node:crypto";
import { fastifyCors } from "@fastify/cors";
import { trace } from "@opentelemetry/api";
import { z } from "zod";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { schema } from "../db/schema/index.ts";
import { db } from "../db/client.ts";
import { dispatchOrderCreated } from "../broker/messages/order-created.ts";

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

app.register(fastifyCors, { origin: "*" });

app.get("/health", () => {
  return "OK";
});

app.post(
  "/orders",
  { schema: { body: z.object({ amount: z.coerce.number() }) } },
  async (request, reply) => {
    const { amount } = request.body;

    const orderId = randomUUID();

    await db.insert(schema.orders).values({
      id: orderId,
      customerId: "7d9966f9-7983-4715-8f02-4d517b92f84f",
      amount,
    });

    trace.getActiveSpan()?.setAttribute("order.id", orderId);

    dispatchOrderCreated({
      orderId,
      amount,
      customer: {
        id: "7d9966f9-7983-4715-8f02-4d517b92f84f",
      },
    });

    return reply.status(201).send();
  }
);

app.listen({ host: "0.0.0.0", port: 3333 }).then(() => {
  console.log("[Orders] HTTP Server running!");
});
