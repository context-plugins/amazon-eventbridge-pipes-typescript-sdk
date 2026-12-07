import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DimensionMapping = {
  /** Dynamic path to the dimension value in the source event. */
  dimensionValue: string;
  /** The data type of the dimension for the time-series data. */
  dimensionValueType: string;
  /**
   * The metadata attributes of the time series. For example, the name and Availability Zone of an
   * Amazon EC2 instance or the name of the manufacturer of a wind turbine are dimensions.
   */
  dimensionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionMappingSchema: Schema<DimensionMapping> = s.object<DimensionMapping>(
  {
    dimensionValue: s.string(),
    dimensionValueType: s.string(),
    dimensionName: s.string(),
    _keysMap: {
      dimensionValue: "DimensionValue",
      dimensionValueType: "DimensionValueType",
      dimensionName: "DimensionName",
    },
  },
  { additionalProperties: s.json() },
);
