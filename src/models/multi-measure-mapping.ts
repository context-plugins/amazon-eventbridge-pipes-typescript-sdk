import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiMeasureAttributeMappingSchema,
  type MultiMeasureAttributeMapping,
} from "./multi-measure-attribute-mapping.js";

export type MultiMeasureMapping = {
  /** The name of the multiple measurements per record (multi-measure). */
  multiMeasureName: string;
  /**
   * Mappings that represent multiple source event fields mapped to measures in the same Timestream
   * for LiveAnalytics record.
   */
  multiMeasureAttributeMappings: MultiMeasureAttributeMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiMeasureMappingSchema: Schema<MultiMeasureMapping> = s.object<MultiMeasureMapping>(
  {
    multiMeasureName: s.string(),
    multiMeasureAttributeMappings: s.array(s.lazy(() => multiMeasureAttributeMappingSchema)),
    _keysMap: {
      multiMeasureName: "MultiMeasureName",
      multiMeasureAttributeMappings: "MultiMeasureAttributeMappings",
    },
  },
  { additionalProperties: s.json() },
);
