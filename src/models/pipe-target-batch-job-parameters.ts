import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchArrayPropertiesSchema, type BatchArrayProperties } from "./batch-array-properties.js";
import { batchContainerOverridesSchema, type BatchContainerOverrides } from "./batch-container-overrides.js";
import { batchJobDependencySchema, type BatchJobDependency } from "./batch-job-dependency.js";
import { batchRetryStrategySchema, type BatchRetryStrategy } from "./batch-retry-strategy.js";

export type PipeTargetBatchJobParameters = {
  /**
   * The job definition used by this job. This value can be one of name, name:revision, or the
   * Amazon Resource Name (ARN) for the job definition. If name is specified without a revision then
   * the latest active revision is used.
   */
  jobDefinition: string;
  /**
   * The name of the job. It can be up to 128 letters long. The first character must be
   * alphanumeric, can contain uppercase and lowercase letters, numbers, hyphens (-), and
   * underscores (_).
   */
  jobName: string;
  arrayProperties?: BatchArrayProperties;
  retryStrategy?: BatchRetryStrategy;
  containerOverrides?: BatchContainerOverrides;
  /**
   * A list of dependencies for the job. A job can depend upon a maximum of 20 jobs. You can specify
   * a SEQUENTIAL type dependency without specifying a job ID for array jobs so that each child
   * array job completes sequentially, starting at index 0. You can also specify an N_TO_N type
   * dependency with a job ID for array jobs. In that case, each index child of this job must wait
   * for the corresponding index child of each dependency to complete before it can begin.
   */
  dependsOn?: BatchJobDependency[];
  /**
   * Additional parameters passed to the job that replace parameter substitution placeholders that
   * are set in the job definition. Parameters are specified as a key and value pair mapping.
   * Parameters included here override any corresponding parameter defaults from the job definition.
   */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetBatchJobParametersSchema: Schema<PipeTargetBatchJobParameters> =
  s.object<PipeTargetBatchJobParameters>(
    {
      jobDefinition: s.string(),
      jobName: s.string(),
      arrayProperties: s.optional(s.lazy(() => batchArrayPropertiesSchema)),
      retryStrategy: s.optional(s.lazy(() => batchRetryStrategySchema)),
      containerOverrides: s.optional(s.lazy(() => batchContainerOverridesSchema)),
      dependsOn: s.optional(s.array(s.lazy(() => batchJobDependencySchema))),
      parameters: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        jobDefinition: "JobDefinition",
        jobName: "JobName",
        arrayProperties: "ArrayProperties",
        retryStrategy: "RetryStrategy",
        containerOverrides: "ContainerOverrides",
        dependsOn: "DependsOn",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
