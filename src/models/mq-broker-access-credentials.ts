import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type MqBrokerAccessCredentials = {
  /** The ARN of the Secrets Manager secret. */
  basicAuth?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mqBrokerAccessCredentialsSchema: Schema<MqBrokerAccessCredentials> =
  s.object<MqBrokerAccessCredentials>(
    {
      basicAuth: s.optional(s.string()),
      _keysMap: {
        basicAuth: "BasicAuth",
      },
    },
    { additionalProperties: s.json() },
  );
