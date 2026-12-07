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
import { pipeTargetParametersSchema, type PipeTargetParameters } from "./pipe-target-parameters.js";
import {
  updatePipeSourceParametersSchema,
  type UpdatePipeSourceParameters,
} from "./update-pipe-source-parameters.js";

export type V1PipesRequestUpdatePipe = {
  /** A description of the pipe. */
  description?: string;
  /** The state the pipe should be in. */
  desiredState?: string;
  sourceParameters?: UpdatePipeSourceParameters;
  /** The ARN of the enrichment resource. */
  enrichment?: string;
  enrichmentParameters?: PipeEnrichmentParameters;
  /** The ARN of the target resource. */
  target?: string;
  targetParameters?: PipeTargetParameters;
  /** The ARN of the role that allows the pipe to send data to the target. */
  roleArn: string;
  logConfiguration?: PipeLogConfigurationParameters;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use, if you choose to use a
   * customer managed key to encrypt pipe data. The identifier can be the key Amazon Resource Name
   * (ARN), KeyId, key alias, or key alias ARN. To update a pipe that is using the default Amazon
   * Web Services owned key to use a customer managed key instead, or update a pipe that is using a
   * customer managed key to use a different customer managed key, specify a customer managed key
   * identifier. To update a pipe that is using a customer managed key to use the default Amazon Web
   * Services owned key, specify an empt
   */
  kmsKeyIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1PipesRequestUpdatePipeSchema: Schema<V1PipesRequestUpdatePipe> =
  s.object<V1PipesRequestUpdatePipe>(
    {
      description: s.optional(s.string()),
      desiredState: s.optional(s.string()),
      sourceParameters: s.optional(s.lazy(() => updatePipeSourceParametersSchema)),
      enrichment: s.optional(s.string()),
      enrichmentParameters: s.optional(s.lazy(() => pipeEnrichmentParametersSchema)),
      target: s.optional(s.string()),
      targetParameters: s.optional(s.lazy(() => pipeTargetParametersSchema)),
      roleArn: s.string(),
      logConfiguration: s.optional(s.lazy(() => pipeLogConfigurationParametersSchema)),
      kmsKeyIdentifier: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        desiredState: "DesiredState",
        sourceParameters: "SourceParameters",
        enrichment: "Enrichment",
        enrichmentParameters: "EnrichmentParameters",
        target: "Target",
        targetParameters: "TargetParameters",
        roleArn: "RoleArn",
        logConfiguration: "LogConfiguration",
        kmsKeyIdentifier: "KmsKeyIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
