import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirehoseLogDestinationParameters = {
  /**
   * Specifies the Amazon Resource Name (ARN) of the Firehose delivery stream to which EventBridge
   * delivers the pipe log records.
   */
  deliveryStreamArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firehoseLogDestinationParametersSchema: Schema<FirehoseLogDestinationParameters> =
  s.object<FirehoseLogDestinationParameters>(
    {
      deliveryStreamArn: s.string(),
      _keysMap: {
        deliveryStreamArn: "DeliveryStreamArn",
      },
    },
    { additionalProperties: s.json() },
  );
