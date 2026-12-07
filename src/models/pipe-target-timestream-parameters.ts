import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionMappingSchema, type DimensionMapping } from "./dimension-mapping.js";
import { multiMeasureMappingSchema, type MultiMeasureMapping } from "./multi-measure-mapping.js";
import { singleMeasureMappingSchema, type SingleMeasureMapping } from "./single-measure-mapping.js";

export type PipeTargetTimestreamParameters = {
  /** Dynamic path to the source data field that represents the time value for your data. */
  timeValue: string;
  /**
   * The granularity of the time units used. Default is MILLISECONDS. Required if TimeFieldType is
   * specified as EPOCH.
   */
  epochTimeUnit?: string;
  /** The type of time value used. The default is EPOCH. */
  timeFieldType?: string;
  /**
   * How to format the timestamps. For example, yyyy-MM-dd'T'HH:mm:ss'Z'. Required if TimeFieldType
   * is specified as TIMESTAMP_FORMAT.
   */
  timestampFormat?: string;
  /**
   * 64 bit version value or source data field that represents the version value for your data.
   * Write requests with a higher version number will update the existing measure values of the
   * record and version. In cases where the measure value is the same, the version will still be
   * updated. Default value is 1. Timestream for LiveAnalytics does not support updating partial
   * measure values in a record. Write requests for duplicate data with a higher version number will
   * update the existing measure value and version. In cases where the measure value is the same,
   * Version will still be updated. Default value
   */
  versionValue: string;
  /**
   * Map source data to dimensions in the target Timestream for LiveAnalytics table. For more
   * information, see Amazon Timestream for LiveAnalytics concepts
   */
  dimensionMappings: DimensionMapping[];
  /**
   * Mappings of single source data fields to individual records in the specified Timestream for
   * LiveAnalytics table.
   */
  singleMeasureMappings?: SingleMeasureMapping[];
  /**
   * Maps multiple measures from the source event to the same record in the specified Timestream for
   * LiveAnalytics table.
   */
  multiMeasureMappings?: MultiMeasureMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetTimestreamParametersSchema: Schema<PipeTargetTimestreamParameters> =
  s.object<PipeTargetTimestreamParameters>(
    {
      timeValue: s.string(),
      epochTimeUnit: s.optional(s.string()),
      timeFieldType: s.optional(s.string()),
      timestampFormat: s.optional(s.string()),
      versionValue: s.string(),
      dimensionMappings: s.array(s.lazy(() => dimensionMappingSchema)),
      singleMeasureMappings: s.optional(s.array(s.lazy(() => singleMeasureMappingSchema))),
      multiMeasureMappings: s.optional(s.array(s.lazy(() => multiMeasureMappingSchema))),
      _keysMap: {
        timeValue: "TimeValue",
        epochTimeUnit: "EpochTimeUnit",
        timeFieldType: "TimeFieldType",
        timestampFormat: "TimestampFormat",
        versionValue: "VersionValue",
        dimensionMappings: "DimensionMappings",
        singleMeasureMappings: "SingleMeasureMappings",
        multiMeasureMappings: "MultiMeasureMappings",
      },
    },
    { additionalProperties: s.json() },
  );
