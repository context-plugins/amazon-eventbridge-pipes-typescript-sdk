import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePipeResponse = {
  /** The ARN of the pipe. */
  arn?: string;
  /** The name of the pipe. */
  name?: string;
  /** The state the pipe should be in. */
  desiredState?: string;
  /** The state the pipe is in. */
  currentState?: string;
  /** The time the pipe was created. */
  creationTime?: Date;
  /** When the pipe was last updated, in ISO-8601 format (YYYY-MM-DDThh:mm:ss.sTZD). */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPipeResponseSchema: Schema<CreatePipeResponse> = s.object<CreatePipeResponse>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    desiredState: s.optional(s.string()),
    currentState: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      desiredState: "DesiredState",
      currentState: "CurrentState",
      creationTime: "CreationTime",
      lastModifiedTime: "LastModifiedTime",
    },
  },
  { additionalProperties: s.json() },
);
