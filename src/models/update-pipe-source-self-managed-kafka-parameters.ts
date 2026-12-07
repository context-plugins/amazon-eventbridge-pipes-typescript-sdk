import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  selfManagedKafkaAccessConfigurationCredentialsSchema,
  type SelfManagedKafkaAccessConfigurationCredentials,
} from "./self-managed-kafka-access-configuration-credentials.js";
import {
  selfManagedKafkaAccessConfigurationVpcSchema,
  type SelfManagedKafkaAccessConfigurationVpc,
} from "./self-managed-kafka-access-configuration-vpc.js";

export type UpdatePipeSourceSelfManagedKafkaParameters = {
  /** The maximum number of records to include in each batch. */
  batchSize?: number;
  /** The maximum length of a time to wait for events. */
  maximumBatchingWindowInSeconds?: number;
  /** Exactly one member is set. */
  credentials?: SelfManagedKafkaAccessConfigurationCredentials;
  /** The ARN of the Secrets Manager secret used for certification. */
  serverRootCaCertificate?: string;
  vpc?: SelfManagedKafkaAccessConfigurationVpc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePipeSourceSelfManagedKafkaParametersSchema: Schema<UpdatePipeSourceSelfManagedKafkaParameters> =
  s.object<UpdatePipeSourceSelfManagedKafkaParameters>(
    {
      batchSize: s.optional(s.int()),
      maximumBatchingWindowInSeconds: s.optional(s.int()),
      credentials: s.optional(s.lazy(() => selfManagedKafkaAccessConfigurationCredentialsSchema)),
      serverRootCaCertificate: s.optional(s.string()),
      vpc: s.optional(s.lazy(() => selfManagedKafkaAccessConfigurationVpcSchema)),
      _keysMap: {
        batchSize: "BatchSize",
        maximumBatchingWindowInSeconds: "MaximumBatchingWindowInSeconds",
        credentials: "Credentials",
        serverRootCaCertificate: "ServerRootCaCertificate",
        vpc: "Vpc",
      },
    },
    { additionalProperties: s.json() },
  );
