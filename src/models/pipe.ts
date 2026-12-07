import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Pipe = {
  /** The name of the pipe. */
  name?: string;
  /** The ARN of the pipe. */
  arn?: string;
  /** The state the pipe should be in. */
  desiredState?: string;
  /** The state the pipe is in. */
  currentState?: string;
  /** The reason the pipe is in its current state. */
  stateReason?: string;
  /** The time the pipe was created. */
  creationTime?: Date;
  /** When the pipe was last updated, in ISO-8601 format (YYYY-MM-DDThh:mm:ss.sTZD). */
  lastModifiedTime?: Date;
  /** The ARN of the source resource. */
  source?: string;
  /** The ARN of the target resource. */
  target?: string;
  /** The ARN of the enrichment resource. */
  enrichment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeSchema: Schema<Pipe> = s.object<Pipe>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    desiredState: s.optional(s.string()),
    currentState: s.optional(s.string()),
    stateReason: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    source: s.optional(s.string()),
    target: s.optional(s.string()),
    enrichment: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      desiredState: "DesiredState",
      currentState: "CurrentState",
      stateReason: "StateReason",
      creationTime: "CreationTime",
      lastModifiedTime: "LastModifiedTime",
      source: "Source",
      target: "Target",
      enrichment: "Enrichment",
    },
  },
  { additionalProperties: s.json() },
);
