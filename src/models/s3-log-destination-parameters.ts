import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3LogDestinationParameters = {
  /**
   * Specifies the name of the Amazon S3 bucket to which EventBridge delivers the log records for
   * the pipe.
   */
  bucketName: string;
  /**
   * Specifies the Amazon Web Services account that owns the Amazon S3 bucket to which EventBridge
   * delivers the log records for the pipe.
   */
  bucketOwner: string;
  /**
   * How EventBridge should format the log records. EventBridge currently only supports json
   * formatting.
   */
  outputFormat?: string;
  /**
   * Specifies any prefix text with which to begin Amazon S3 log object names. You can use prefixes
   * to organize the data that you store in Amazon S3 buckets. A prefix is a string of characters at
   * the beginning of the object key name. A prefix can be any length, subject to the maximum length
   * of the object key name (1,024 bytes). For more information, see Organizing objects using
   * prefixes in the Amazon Simple Storage Service User Guide.
   */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LogDestinationParametersSchema: Schema<S3LogDestinationParameters> =
  s.object<S3LogDestinationParameters>(
    {
      bucketName: s.string(),
      bucketOwner: s.string(),
      outputFormat: s.optional(s.string()),
      prefix: s.optional(s.string()),
      _keysMap: {
        bucketName: "BucketName",
        bucketOwner: "BucketOwner",
        outputFormat: "OutputFormat",
        prefix: "Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
