import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipeTargetSqsQueueParameters = {
  /** The FIFO message group ID to use as the target. */
  messageGroupId?: string;
  /**
   * This parameter applies only to FIFO (first-in-first-out) queues. The token used for
   * deduplication of sent messages.
   */
  messageDeduplicationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetSqsQueueParametersSchema: Schema<PipeTargetSqsQueueParameters> =
  s.object<PipeTargetSqsQueueParameters>(
    {
      messageGroupId: s.optional(s.string()),
      messageDeduplicationId: s.optional(s.string()),
      _keysMap: {
        messageGroupId: "MessageGroupId",
        messageDeduplicationId: "MessageDeduplicationId",
      },
    },
    { additionalProperties: s.json() },
  );
