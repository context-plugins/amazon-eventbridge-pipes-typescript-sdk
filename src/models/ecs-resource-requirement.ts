import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcsResourceRequirement = {
  /**
   * The type of resource to assign to a container. The supported values are GPU or
   * InferenceAccelerator.
   */
  type: string;
  /**
   * The value for the specified resource type. If the GPU type is used, the value is the number of
   * physical GPUs the Amazon ECS container agent reserves for the container. The number of GPUs
   * that's reserved for all containers in a task can't exceed the number of available GPUs on the
   * container instance that the task is launched on. If the InferenceAccelerator type is used, the
   * value matches the deviceName for an InferenceAccelerator specified in a task definition.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsResourceRequirementSchema: Schema<EcsResourceRequirement> = s.object<EcsResourceRequirement>(
  {
    type: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
