import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type SelfManagedKafkaAccessConfigurationCredentials = {
  /** The ARN of the Secrets Manager secret. */
  basicAuth?: string;
  /** The ARN of the Secrets Manager secret. */
  saslScram512Auth?: string;
  /** The ARN of the Secrets Manager secret. */
  saslScram256Auth?: string;
  /** The ARN of the Secrets Manager secret. */
  clientCertificateTlsAuth?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selfManagedKafkaAccessConfigurationCredentialsSchema: Schema<SelfManagedKafkaAccessConfigurationCredentials> =
  s.object<SelfManagedKafkaAccessConfigurationCredentials>(
    {
      basicAuth: s.optional(s.string()),
      saslScram512Auth: s.optional(s.string()),
      saslScram256Auth: s.optional(s.string()),
      clientCertificateTlsAuth: s.optional(s.string()),
      _keysMap: {
        basicAuth: "BasicAuth",
        saslScram512Auth: "SaslScram512Auth",
        saslScram256Auth: "SaslScram256Auth",
        clientCertificateTlsAuth: "ClientCertificateTlsAuth",
      },
    },
    { additionalProperties: s.json() },
  );
