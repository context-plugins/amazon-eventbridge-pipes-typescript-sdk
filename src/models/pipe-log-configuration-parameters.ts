import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudwatchLogsLogDestinationParametersSchema,
  type CloudwatchLogsLogDestinationParameters,
} from "./cloudwatch-logs-log-destination-parameters.js";
import {
  firehoseLogDestinationParametersSchema,
  type FirehoseLogDestinationParameters,
} from "./firehose-log-destination-parameters.js";
import {
  s3LogDestinationParametersSchema,
  type S3LogDestinationParameters,
} from "./s3-log-destination-parameters.js";

export type PipeLogConfigurationParameters = {
  s3LogDestination?: S3LogDestinationParameters;
  firehoseLogDestination?: FirehoseLogDestinationParameters;
  cloudwatchLogsLogDestination?: CloudwatchLogsLogDestinationParameters;
  /**
   * The level of logging detail to include. This applies to all log destinations for the pipe. For
   * more information, see Specifying EventBridge Pipes log level in the Amazon EventBridge User
   * Guide.
   */
  level: string;
  /**
   * Specify ALL to include the execution data (specifically, the payload, awsRequest, and
   * awsResponse fields) in the log messages for this pipe. This applies to all log destinations for
   * the pipe. For more information, see Including execution data in logs in the Amazon EventBridge
   * User Guide. By default, execution data is not included.
   */
  includeExecutionData?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeLogConfigurationParametersSchema: Schema<PipeLogConfigurationParameters> =
  s.object<PipeLogConfigurationParameters>(
    {
      s3LogDestination: s.optional(s.lazy(() => s3LogDestinationParametersSchema)),
      firehoseLogDestination: s.optional(s.lazy(() => firehoseLogDestinationParametersSchema)),
      cloudwatchLogsLogDestination: s.optional(s.lazy(() => cloudwatchLogsLogDestinationParametersSchema)),
      level: s.string(),
      includeExecutionData: s.optional(s.array(s.string())),
      _keysMap: {
        s3LogDestination: "S3LogDestination",
        firehoseLogDestination: "FirehoseLogDestination",
        cloudwatchLogsLogDestination: "CloudwatchLogsLogDestination",
        level: "Level",
        includeExecutionData: "IncludeExecutionData",
      },
    },
    { additionalProperties: s.json() },
  );
