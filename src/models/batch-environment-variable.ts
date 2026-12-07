import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchEnvironmentVariable = {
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

export const batchEnvironmentVariableSchema: Schema<BatchEnvironmentVariable> =
  s.object<BatchEnvironmentVariable>(
    {
      name: s.optional(s.string()),
      value: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
