import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudwatchLogsLogDestinationParameters = {
  /**
   * The Amazon Web Services Resource Name (ARN) for the CloudWatch log group to which EventBridge
   * sends the log records.
   */
  logGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchLogsLogDestinationParametersSchema: Schema<CloudwatchLogsLogDestinationParameters> =
  s.object<CloudwatchLogsLogDestinationParameters>(
    {
      logGroupArn: s.string(),
      _keysMap: {
        logGroupArn: "LogGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
