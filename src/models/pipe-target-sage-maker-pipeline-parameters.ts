import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sageMakerPipelineParameterSchema,
  type SageMakerPipelineParameter,
} from "./sage-maker-pipeline-parameter.js";

export type PipeTargetSageMakerPipelineParameters = {
  /** List of Parameter names and values for SageMaker Model Building Pipeline execution. */
  pipelineParameterList?: SageMakerPipelineParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetSageMakerPipelineParametersSchema: Schema<PipeTargetSageMakerPipelineParameters> =
  s.object<PipeTargetSageMakerPipelineParameters>(
    {
      pipelineParameterList: s.optional(s.array(s.lazy(() => sageMakerPipelineParameterSchema))),
      _keysMap: {
        pipelineParameterList: "PipelineParameterList",
      },
    },
    { additionalProperties: s.json() },
  );
