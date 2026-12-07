import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeadLetterConfig = {
  /**
   * The ARN of the specified target for the dead-letter queue. For Amazon Kinesis stream and Amazon
   * DynamoDB stream sources, specify either an Amazon SNS topic or Amazon SQS queue ARN.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deadLetterConfigSchema: Schema<DeadLetterConfig> = s.object<DeadLetterConfig>(
  {
    arn: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
