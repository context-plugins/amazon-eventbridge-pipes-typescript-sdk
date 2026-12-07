import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SingleMeasureMapping = {
  /** Dynamic path of the source field to map to the measure in the record. */
  measureValue: string;
  /** Data type of the source field. */
  measureValueType: string;
  /** Target measure name for the measurement attribute in the Timestream table. */
  measureName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const singleMeasureMappingSchema: Schema<SingleMeasureMapping> = s.object<SingleMeasureMapping>(
  {
    measureValue: s.string(),
    measureValueType: s.string(),
    measureName: s.string(),
    _keysMap: {
      measureValue: "MeasureValue",
      measureValueType: "MeasureValueType",
      measureName: "MeasureName",
    },
  },
  { additionalProperties: s.json() },
);
