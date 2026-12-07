import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcsEnvironmentVariable = {
  /**
   * The name of the key-value pair. For environment variables, this is the name of the environment
   * variable.
   */
  name?: string;
  /**
   * The value of the key-value pair. For environment variables, this is the value of the
   * environment variable.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsEnvironmentVariableSchema: Schema<EcsEnvironmentVariable> = s.object<EcsEnvironmentVariable>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
