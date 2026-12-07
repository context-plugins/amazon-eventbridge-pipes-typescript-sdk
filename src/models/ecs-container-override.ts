import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecsEnvironmentFileSchema, type EcsEnvironmentFile } from "./ecs-environment-file.js";
import { ecsEnvironmentVariableSchema, type EcsEnvironmentVariable } from "./ecs-environment-variable.js";
import { ecsResourceRequirementSchema, type EcsResourceRequirement } from "./ecs-resource-requirement.js";

export type EcsContainerOverride = {
  /**
   * The command to send to the container that overrides the default command from the Docker image
   * or the task definition. You must also specify a container name.
   */
  command?: string[];
  /**
   * The number of cpu units reserved for the container, instead of the default value from the task
   * definition. You must also specify a container name.
   */
  cpu?: number;
  /**
   * The environment variables to send to the container. You can add new environment variables,
   * which are added to the container at launch, or you can override the existing environment
   * variables from the Docker image or the task definition. You must also specify a container name.
   */
  environment?: EcsEnvironmentVariable[];
  /**
   * A list of files containing the environment variables to pass to a container, instead of the
   * value from the container definition.
   */
  environmentFiles?: EcsEnvironmentFile[];
  /**
   * The hard limit (in MiB) of memory to present to the container, instead of the default value
   * from the task definition. If your container attempts to exceed the memory specified here, the
   * container is killed. You must also specify a container name.
   */
  memory?: number;
  /**
   * The soft limit (in MiB) of memory to reserve for the container, instead of the default value
   * from the task definition. You must also specify a container name.
   */
  memoryReservation?: number;
  /**
   * The name of the container that receives the override. This parameter is required if any
   * override is specified.
   */
  name?: string;
  /**
   * The type and amount of a resource to assign to a container, instead of the default value from
   * the task definition. The only supported resource is a GPU.
   */
  resourceRequirements?: EcsResourceRequirement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsContainerOverrideSchema: Schema<EcsContainerOverride> = s.object<EcsContainerOverride>(
  {
    command: s.optional(s.array(s.string())),
    cpu: s.optional(s.int()),
    environment: s.optional(s.array(s.lazy(() => ecsEnvironmentVariableSchema))),
    environmentFiles: s.optional(s.array(s.lazy(() => ecsEnvironmentFileSchema))),
    memory: s.optional(s.int()),
    memoryReservation: s.optional(s.int()),
    name: s.optional(s.string()),
    resourceRequirements: s.optional(s.array(s.lazy(() => ecsResourceRequirementSchema))),
    _keysMap: {
      command: "Command",
      cpu: "Cpu",
      environment: "Environment",
      environmentFiles: "EnvironmentFiles",
      memory: "Memory",
      memoryReservation: "MemoryReservation",
      name: "Name",
      resourceRequirements: "ResourceRequirements",
    },
  },
  { additionalProperties: s.json() },
);
