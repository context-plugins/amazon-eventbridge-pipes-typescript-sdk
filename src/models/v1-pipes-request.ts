import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipeEnrichmentParametersSchema,
  type PipeEnrichmentParameters,
} from "./pipe-enrichment-parameters.js";
import {
  pipeLogConfigurationParametersSchema,
  type PipeLogConfigurationParameters,
} from "./pipe-log-configuration-parameters.js";
import { pipeSourceParametersSchema, type PipeSourceParameters } from "./pipe-source-parameters.js";
import { pipeTargetParametersSchema, type PipeTargetParameters } from "./pipe-target-parameters.js";

export type V1PipesRequest = {
  /** A description of the pipe. */
  description?: string;
  /** The state the pipe should be in. */
  desiredState?: string;
  /** The ARN of the source resource. */
  source: string;
  sourceParameters?: PipeSourceParameters;
  /** The ARN of the enrichment resource. */
  enrichment?: string;
  enrichmentParameters?: PipeEnrichmentParameters;
  /** The ARN of the target resource. */
  target: string;
  targetParameters?: PipeTargetParameters;
  /** The ARN of the role that allows the pipe to send data to the target. */
  roleArn: string;
  /** The list of key-value pairs to associate with the pipe. */
  tags?: Record<string, string>;
  logConfiguration?: PipeLogConfigurationParameters;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use, if you choose to use a
   * customer managed key to encrypt pipe data. The identifier can be the key Amazon Resource Name
   * (ARN), KeyId, key alias, or key alias ARN. If you do not specify a customer managed key
   * identifier, EventBridge uses an Amazon Web Services owned key to encrypt pipe data. For more
   * information, see Managing keys in the Key Management Service Developer Guide.
   */
  kmsKeyIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1PipesRequestSchema: Schema<V1PipesRequest> = s.object<V1PipesRequest>(
  {
    description: s.optional(s.string()),
    desiredState: s.optional(s.string()),
    source: s.string(),
    sourceParameters: s.optional(s.lazy(() => pipeSourceParametersSchema)),
    enrichment: s.optional(s.string()),
    enrichmentParameters: s.optional(s.lazy(() => pipeEnrichmentParametersSchema)),
    target: s.string(),
    targetParameters: s.optional(s.lazy(() => pipeTargetParametersSchema)),
    roleArn: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    logConfiguration: s.optional(s.lazy(() => pipeLogConfigurationParametersSchema)),
    kmsKeyIdentifier: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      desiredState: "DesiredState",
      source: "Source",
      sourceParameters: "SourceParameters",
      enrichment: "Enrichment",
      enrichmentParameters: "EnrichmentParameters",
      target: "Target",
      targetParameters: "TargetParameters",
      roleArn: "RoleArn",
      tags: "Tags",
      logConfiguration: "LogConfiguration",
      kmsKeyIdentifier: "KmsKeyIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
