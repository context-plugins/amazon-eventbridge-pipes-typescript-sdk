import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipeTargetLambdaFunctionParameters = {
  /**
   * Specify whether to invoke the function synchronously or asynchronously. REQUEST_RESPONSE
   * (default) - Invoke synchronously. This corresponds to the RequestResponse option in the
   * InvocationType parameter for the Lambda Invoke API. FIRE_AND_FORGET - Invoke asynchronously.
   * This corresponds to the Event option in the InvocationType parameter for the Lambda Invoke API.
   * For more information, see Invocation types in the Amazon EventBridge User Guide.
   */
  invocationType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetLambdaFunctionParametersSchema: Schema<PipeTargetLambdaFunctionParameters> =
  s.object<PipeTargetLambdaFunctionParameters>(
    {
      invocationType: s.optional(s.string()),
      _keysMap: {
        invocationType: "InvocationType",
      },
    },
    { additionalProperties: s.json() },
  );
