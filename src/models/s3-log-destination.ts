import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3LogDestination = {
  /**
   * The name of the Amazon S3 bucket to which EventBridge delivers the log records for the pipe.
   */
  bucketName?: string;
  /**
   * The prefix text with which to begin Amazon S3 log object names. For more information, see
   * Organizing objects using prefixes in the Amazon Simple Storage Service User Guide.
   */
  prefix?: string;
  /**
   * The Amazon Web Services account that owns the Amazon S3 bucket to which EventBridge delivers
   * the log records for the pipe.
   */
  bucketOwner?: string;
  /**
   * The format EventBridge uses for the log records. EventBridge currently only supports json
   * formatting.
   */
  outputFormat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LogDestinationSchema: Schema<S3LogDestination> = s.object<S3LogDestination>(
  {
    bucketName: s.optional(s.string()),
    prefix: s.optional(s.string()),
    bucketOwner: s.optional(s.string()),
    outputFormat: s.optional(s.string()),
    _keysMap: {
      bucketName: "BucketName",
      prefix: "Prefix",
      bucketOwner: "BucketOwner",
      outputFormat: "OutputFormat",
    },
  },
  { additionalProperties: s.json() },
);
