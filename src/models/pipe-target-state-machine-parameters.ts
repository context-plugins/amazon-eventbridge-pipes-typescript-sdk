import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipeTargetStateMachineParameters = {
  /**
   * Specify whether to invoke the Step Functions state machine synchronously or asynchronously.
   * REQUEST_RESPONSE (default) - Invoke synchronously. For more information, see StartSyncExecution
   * in the Step Functions API Reference. REQUEST_RESPONSE is not supported for STANDARD state
   * machine workflows. FIRE_AND_FORGET - Invoke asynchronously. For more information, see
   * StartExecution in the Step Functions API Reference. For more information, see Invocation types
   * in the Amazon EventBridge User Guide.
   */
  invocationType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetStateMachineParametersSchema: Schema<PipeTargetStateMachineParameters> =
  s.object<PipeTargetStateMachineParameters>(
    {
      invocationType: s.optional(s.string()),
      _keysMap: {
        invocationType: "InvocationType",
      },
    },
    { additionalProperties: s.json() },
  );
