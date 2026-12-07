import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filter = {
  /** The event pattern. */
  pattern?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    pattern: s.optional(s.string()),
    _keysMap: {
      pattern: "Pattern",
    },
  },
  { additionalProperties: s.json() },
);
