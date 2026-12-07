import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchEnvironmentVariableSchema,
  type BatchEnvironmentVariable,
} from "./batch-environment-variable.js";
import {
  batchResourceRequirementSchema,
  type BatchResourceRequirement,
} from "./batch-resource-requirement.js";

export type BatchContainerOverrides = {
  /**
   * The command to send to the container that overrides the default command from the Docker image
   * or the task definition.
   */
  command?: string[];
  /**
   * The environment variables to send to the container. You can add new environment variables,
   * which are added to the container at launch, or you can override the existing environment
   * variables from the Docker image or the task definition. Environment variables cannot start with
   * "Batch". This naming convention is reserved for variables that Batch sets.
   */
  environment?: BatchEnvironmentVariable[];
  /**
   * The instance type to use for a multi-node parallel job. This parameter isn't applicable to
   * single-node container jobs or jobs that run on Fargate resources, and shouldn't be provided.
   */
  instanceType?: string;
  /**
   * The type and amount of resources to assign to a container. This overrides the settings in the
   * job definition. The supported resources include GPU, MEMORY, and VCPU.
   */
  resourceRequirements?: BatchResourceRequirement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchContainerOverridesSchema: Schema<BatchContainerOverrides> =
  s.object<BatchContainerOverrides>(
    {
      command: s.optional(s.array(s.string())),
      environment: s.optional(s.array(s.lazy(() => batchEnvironmentVariableSchema))),
      instanceType: s.optional(s.string()),
      resourceRequirements: s.optional(s.array(s.lazy(() => batchResourceRequirementSchema))),
      _keysMap: {
        command: "Command",
        environment: "Environment",
        instanceType: "InstanceType",
        resourceRequirements: "ResourceRequirements",
      },
    },
    { additionalProperties: s.json() },
  );
