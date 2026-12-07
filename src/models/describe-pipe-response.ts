import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipeEnrichmentParametersSchema,
  type PipeEnrichmentParameters,
} from "./pipe-enrichment-parameters.js";
import { pipeLogConfigurationSchema, type PipeLogConfiguration } from "./pipe-log-configuration.js";
import { pipeSourceParametersSchema, type PipeSourceParameters } from "./pipe-source-parameters.js";
import { pipeTargetParametersSchema, type PipeTargetParameters } from "./pipe-target-parameters.js";

export type DescribePipeResponse = {
  /** The ARN of the pipe. */
  arn?: string;
  /** The name of the pipe. */
  name?: string;
  /** A description of the pipe. */
  description?: string;
  /** The state the pipe should be in. */
  desiredState?: string;
  /** The state the pipe is in. */
  currentState?: string;
  /** The reason the pipe is in its current state. */
  stateReason?: string;
  /** The ARN of the source resource. */
  source?: string;
  sourceParameters?: PipeSourceParameters;
  /** The ARN of the enrichment resource. */
  enrichment?: string;
  enrichmentParameters?: PipeEnrichmentParameters;
  /** The ARN of the target resource. */
  target?: string;
  targetParameters?: PipeTargetParameters;
  /** The ARN of the role that allows the pipe to send data to the target. */
  roleArn?: string;
  /** The list of key-value pairs to associate with the pipe. */
  tags?: Record<string, string>;
  /** The time the pipe was created. */
  creationTime?: Date;
  /** When the pipe was last updated, in ISO-8601 format (YYYY-MM-DDThh:mm:ss.sTZD). */
  lastModifiedTime?: Date;
  logConfiguration?: PipeLogConfiguration;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use to encrypt pipe data, if
   * one has been specified. For more information, see Data encryption in EventBridge in the Amazon
   * EventBridge User Guide.
   */
  kmsKeyIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePipeResponseSchema: Schema<DescribePipeResponse> = s.object<DescribePipeResponse>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    desiredState: s.optional(s.string()),
    currentState: s.optional(s.string()),
    stateReason: s.optional(s.string()),
    source: s.optional(s.string()),
    sourceParameters: s.optional(s.lazy(() => pipeSourceParametersSchema)),
    enrichment: s.optional(s.string()),
    enrichmentParameters: s.optional(s.lazy(() => pipeEnrichmentParametersSchema)),
    target: s.optional(s.string()),
    targetParameters: s.optional(s.lazy(() => pipeTargetParametersSchema)),
    roleArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    logConfiguration: s.optional(s.lazy(() => pipeLogConfigurationSchema)),
    kmsKeyIdentifier: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      description: "Description",
      desiredState: "DesiredState",
      currentState: "CurrentState",
      stateReason: "StateReason",
      source: "Source",
      sourceParameters: "SourceParameters",
      enrichment: "Enrichment",
      enrichmentParameters: "EnrichmentParameters",
      target: "Target",
      targetParameters: "TargetParameters",
      roleArn: "RoleArn",
      tags: "Tags",
      creationTime: "CreationTime",
      lastModifiedTime: "LastModifiedTime",
      logConfiguration: "LogConfiguration",
      kmsKeyIdentifier: "KmsKeyIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
