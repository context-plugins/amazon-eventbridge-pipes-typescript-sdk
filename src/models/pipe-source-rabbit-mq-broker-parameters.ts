import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mqBrokerAccessCredentialsSchema,
  type MqBrokerAccessCredentials,
} from "./mq-broker-access-credentials.js";

export type PipeSourceRabbitMqBrokerParameters = {
  /** Exactly one member is set. */
  credentials: MqBrokerAccessCredentials;
  /** The name of the destination queue to consume. */
  queueName: string;
  /** The name of the virtual host associated with the source broker. */
  virtualHost?: string;
  /** The maximum number of records to include in each batch. */
  batchSize?: number;
  /** The maximum length of a time to wait for events. */
  maximumBatchingWindowInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeSourceRabbitMqBrokerParametersSchema: Schema<PipeSourceRabbitMqBrokerParameters> =
  s.object<PipeSourceRabbitMqBrokerParameters>(
    {
      credentials: mqBrokerAccessCredentialsSchema,
      queueName: s.string(),
      virtualHost: s.optional(s.string()),
      batchSize: s.optional(s.int()),
      maximumBatchingWindowInSeconds: s.optional(s.int()),
      _keysMap: {
        credentials: "Credentials",
        queueName: "QueueName",
        virtualHost: "VirtualHost",
        batchSize: "BatchSize",
        maximumBatchingWindowInSeconds: "MaximumBatchingWindowInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
