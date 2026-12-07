import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SageMakerPipelineParameter = {
  /** Name of parameter to start execution of a SageMaker Model Building Pipeline. */
  name: string;
  /** Value of parameter to start execution of a SageMaker Model Building Pipeline. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sageMakerPipelineParameterSchema: Schema<SageMakerPipelineParameter> =
  s.object<SageMakerPipelineParameter>(
    {
      name: s.string(),
      value: s.string(),
      _keysMap: {
        name: "Name",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
