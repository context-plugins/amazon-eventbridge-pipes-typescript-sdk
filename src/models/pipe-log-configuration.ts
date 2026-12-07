import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudwatchLogsLogDestinationSchema,
  type CloudwatchLogsLogDestination,
} from "./cloudwatch-logs-log-destination.js";
import { firehoseLogDestinationSchema, type FirehoseLogDestination } from "./firehose-log-destination.js";
import { s3LogDestinationSchema, type S3LogDestination } from "./s3-log-destination.js";

export type PipeLogConfiguration = {
  s3LogDestination?: S3LogDestination;
  firehoseLogDestination?: FirehoseLogDestination;
  cloudwatchLogsLogDestination?: CloudwatchLogsLogDestination;
  /** The level of logging detail to include. This applies to all log destinations for the pipe. */
  level?: string;
  /**
   * Whether the execution data (specifically, the payload, awsRequest, and awsResponse fields) is
   * included in the log messages for this pipe. This applies to all log destinations for the pipe.
   * For more information, see Including execution data in logs in the Amazon EventBridge User
   * Guide.
   */
  includeExecutionData?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeLogConfigurationSchema: Schema<PipeLogConfiguration> = s.object<PipeLogConfiguration>(
  {
    s3LogDestination: s.optional(s.lazy(() => s3LogDestinationSchema)),
    firehoseLogDestination: s.optional(s.lazy(() => firehoseLogDestinationSchema)),
    cloudwatchLogsLogDestination: s.optional(s.lazy(() => cloudwatchLogsLogDestinationSchema)),
    level: s.optional(s.string()),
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
