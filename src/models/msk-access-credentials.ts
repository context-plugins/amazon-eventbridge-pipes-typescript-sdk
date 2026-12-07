import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type MskAccessCredentials = {
  /** The ARN of the Secrets Manager secret. */
  saslScram512Auth?: string;
  /** The ARN of the Secrets Manager secret. */
  clientCertificateTlsAuth?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mskAccessCredentialsSchema: Schema<MskAccessCredentials> = s.object<MskAccessCredentials>(
  {
    saslScram512Auth: s.optional(s.string()),
    clientCertificateTlsAuth: s.optional(s.string()),
    _keysMap: {
      saslScram512Auth: "SaslScram512Auth",
      clientCertificateTlsAuth: "ClientCertificateTlsAuth",
    },
  },
  { additionalProperties: s.json() },
);
