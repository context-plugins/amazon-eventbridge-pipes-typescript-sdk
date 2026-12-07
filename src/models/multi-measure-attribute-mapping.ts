import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiMeasureAttributeMapping = {
  /** Dynamic path to the measurement attribute in the source event. */
  measureValue: string;
  /** Data type of the measurement attribute in the source event. */
  measureValueType: string;
  /** Target measure name to be used. */
  multiMeasureAttributeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiMeasureAttributeMappingSchema: Schema<MultiMeasureAttributeMapping> =
  s.object<MultiMeasureAttributeMapping>(
    {
      measureValue: s.string(),
      measureValueType: s.string(),
      multiMeasureAttributeName: s.string(),
      _keysMap: {
        measureValue: "MeasureValue",
        measureValueType: "MeasureValueType",
        multiMeasureAttributeName: "MultiMeasureAttributeName",
      },
    },
    { additionalProperties: s.json() },
  );
