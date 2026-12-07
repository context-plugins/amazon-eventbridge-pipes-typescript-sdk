import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipeEnrichmentHttpParametersSchema,
  type PipeEnrichmentHttpParameters,
} from "./pipe-enrichment-http-parameters.js";

export type PipeEnrichmentParameters = {
  /**
   * Valid JSON text passed to the enrichment. In this case, nothing from the event itself is passed
   * to the enrichment. For more information, see The JavaScript Object Notation (JSON) Data
   * Interchange Format. To remove an input template, specify an empty string.
   */
  inputTemplate?: string;
  httpParameters?: PipeEnrichmentHttpParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeEnrichmentParametersSchema: Schema<PipeEnrichmentParameters> =
  s.object<PipeEnrichmentParameters>(
    {
      inputTemplate: s.optional(s.string()),
      httpParameters: s.optional(s.lazy(() => pipeEnrichmentHttpParametersSchema)),
      _keysMap: {
        inputTemplate: "InputTemplate",
        httpParameters: "HttpParameters",
      },
    },
    { additionalProperties: s.json() },
  );
