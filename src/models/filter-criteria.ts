import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type FilterCriteria = {
  /** The event patterns. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterCriteriaSchema: Schema<FilterCriteria> = s.object<FilterCriteria>(
  {
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    _keysMap: {
      filters: "Filters",
    },
  },
  { additionalProperties: s.json() },
);
