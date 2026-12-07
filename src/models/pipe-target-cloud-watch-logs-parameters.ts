import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipeTargetCloudWatchLogsParameters = {
  /** The name of the log stream. */
  logStreamName?: string;
  /**
   * The time the event occurred, expressed as the number of milliseconds after Jan 1, 1970 00:00:00
   * UTC.
   */
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetCloudWatchLogsParametersSchema: Schema<PipeTargetCloudWatchLogsParameters> =
  s.object<PipeTargetCloudWatchLogsParameters>(
    {
      logStreamName: s.optional(s.string()),
      timestamp: s.optional(s.string()),
      _keysMap: {
        logStreamName: "LogStreamName",
        timestamp: "Timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
