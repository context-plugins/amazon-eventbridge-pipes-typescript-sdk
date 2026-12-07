import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipeTargetBatchJobParametersSchema,
  type PipeTargetBatchJobParameters,
} from "./pipe-target-batch-job-parameters.js";
import {
  pipeTargetCloudWatchLogsParametersSchema,
  type PipeTargetCloudWatchLogsParameters,
} from "./pipe-target-cloud-watch-logs-parameters.js";
import {
  pipeTargetEcsTaskParametersSchema,
  type PipeTargetEcsTaskParameters,
} from "./pipe-target-ecs-task-parameters.js";
import {
  pipeTargetEventBridgeEventBusParametersSchema,
  type PipeTargetEventBridgeEventBusParameters,
} from "./pipe-target-event-bridge-event-bus-parameters.js";
import {
  pipeTargetHttpParametersSchema,
  type PipeTargetHttpParameters,
} from "./pipe-target-http-parameters.js";
import {
  pipeTargetKinesisStreamParametersSchema,
  type PipeTargetKinesisStreamParameters,
} from "./pipe-target-kinesis-stream-parameters.js";
import {
  pipeTargetLambdaFunctionParametersSchema,
  type PipeTargetLambdaFunctionParameters,
} from "./pipe-target-lambda-function-parameters.js";
import {
  pipeTargetRedshiftDataParametersSchema,
  type PipeTargetRedshiftDataParameters,
} from "./pipe-target-redshift-data-parameters.js";
import {
  pipeTargetSageMakerPipelineParametersSchema,
  type PipeTargetSageMakerPipelineParameters,
} from "./pipe-target-sage-maker-pipeline-parameters.js";
import {
  pipeTargetSqsQueueParametersSchema,
  type PipeTargetSqsQueueParameters,
} from "./pipe-target-sqs-queue-parameters.js";
import {
  pipeTargetStateMachineParametersSchema,
  type PipeTargetStateMachineParameters,
} from "./pipe-target-state-machine-parameters.js";
import {
  pipeTargetTimestreamParametersSchema,
  type PipeTargetTimestreamParameters,
} from "./pipe-target-timestream-parameters.js";

export type PipeTargetParameters = {
  /**
   * Valid JSON text passed to the target. In this case, nothing from the event itself is passed to
   * the target. For more information, see The JavaScript Object Notation (JSON) Data Interchange
   * Format. To remove an input template, specify an empty string.
   */
  inputTemplate?: string;
  lambdaFunctionParameters?: PipeTargetLambdaFunctionParameters;
  stepFunctionStateMachineParameters?: PipeTargetStateMachineParameters;
  kinesisStreamParameters?: PipeTargetKinesisStreamParameters;
  ecsTaskParameters?: PipeTargetEcsTaskParameters;
  batchJobParameters?: PipeTargetBatchJobParameters;
  sqsQueueParameters?: PipeTargetSqsQueueParameters;
  httpParameters?: PipeTargetHttpParameters;
  redshiftDataParameters?: PipeTargetRedshiftDataParameters;
  sageMakerPipelineParameters?: PipeTargetSageMakerPipelineParameters;
  eventBridgeEventBusParameters?: PipeTargetEventBridgeEventBusParameters;
  cloudWatchLogsParameters?: PipeTargetCloudWatchLogsParameters;
  timestreamParameters?: PipeTargetTimestreamParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetParametersSchema: Schema<PipeTargetParameters> = s.object<PipeTargetParameters>(
  {
    inputTemplate: s.optional(s.string()),
    lambdaFunctionParameters: s.optional(s.lazy(() => pipeTargetLambdaFunctionParametersSchema)),
    stepFunctionStateMachineParameters: s.optional(s.lazy(() => pipeTargetStateMachineParametersSchema)),
    kinesisStreamParameters: s.optional(s.lazy(() => pipeTargetKinesisStreamParametersSchema)),
    ecsTaskParameters: s.optional(s.lazy(() => pipeTargetEcsTaskParametersSchema)),
    batchJobParameters: s.optional(s.lazy(() => pipeTargetBatchJobParametersSchema)),
    sqsQueueParameters: s.optional(s.lazy(() => pipeTargetSqsQueueParametersSchema)),
    httpParameters: s.optional(s.lazy(() => pipeTargetHttpParametersSchema)),
    redshiftDataParameters: s.optional(s.lazy(() => pipeTargetRedshiftDataParametersSchema)),
    sageMakerPipelineParameters: s.optional(s.lazy(() => pipeTargetSageMakerPipelineParametersSchema)),
    eventBridgeEventBusParameters: s.optional(s.lazy(() => pipeTargetEventBridgeEventBusParametersSchema)),
    cloudWatchLogsParameters: s.optional(s.lazy(() => pipeTargetCloudWatchLogsParametersSchema)),
    timestreamParameters: s.optional(s.lazy(() => pipeTargetTimestreamParametersSchema)),
    _keysMap: {
      inputTemplate: "InputTemplate",
      lambdaFunctionParameters: "LambdaFunctionParameters",
      stepFunctionStateMachineParameters: "StepFunctionStateMachineParameters",
      kinesisStreamParameters: "KinesisStreamParameters",
      ecsTaskParameters: "EcsTaskParameters",
      batchJobParameters: "BatchJobParameters",
      sqsQueueParameters: "SqsQueueParameters",
      httpParameters: "HttpParameters",
      redshiftDataParameters: "RedshiftDataParameters",
      sageMakerPipelineParameters: "SageMakerPipelineParameters",
      eventBridgeEventBusParameters: "EventBridgeEventBusParameters",
      cloudWatchLogsParameters: "CloudWatchLogsParameters",
      timestreamParameters: "TimestreamParameters",
    },
  },
  { additionalProperties: s.json() },
);
