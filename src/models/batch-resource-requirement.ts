import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchResourceRequirement = {
  /**
   * The type of resource to assign to a container. The supported resources include GPU, MEMORY, and
   * VCPU.
   */
  type: string;
  /**
   * The quantity of the specified resource to reserve for the container. The values vary based on
   * the type specified. type="GPU" The number of physical GPUs to reserve for the container. Make
   * sure that the number of GPUs reserved for all containers in a job doesn't exceed the number of
   * available GPUs on the compute resource that the job is launched on. GPUs aren't available for
   * jobs that are running on Fargate resources. type="MEMORY" The memory hard limit (in MiB)
   * present to the container. This parameter is supported for jobs that are running on EC2
   * resources. If your container attempts to exceed
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchResourceRequirementSchema: Schema<BatchResourceRequirement> =
  s.object<BatchResourceRequirement>(
    {
      type: s.string(),
      value: s.string(),
      _keysMap: {
        type: "Type",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
