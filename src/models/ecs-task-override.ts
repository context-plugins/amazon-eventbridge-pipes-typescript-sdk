import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecsContainerOverrideSchema, type EcsContainerOverride } from "./ecs-container-override.js";
import { ecsEphemeralStorageSchema, type EcsEphemeralStorage } from "./ecs-ephemeral-storage.js";
import {
  ecsInferenceAcceleratorOverrideSchema,
  type EcsInferenceAcceleratorOverride,
} from "./ecs-inference-accelerator-override.js";

export type EcsTaskOverride = {
  /** One or more container overrides that are sent to a task. */
  containerOverrides?: EcsContainerOverride[];
  /** The cpu override for the task. */
  cpu?: string;
  ephemeralStorage?: EcsEphemeralStorage;
  /**
   * The Amazon Resource Name (ARN) of the task execution IAM role override for the task. For more
   * information, see Amazon ECS task execution IAM role in the Amazon Elastic Container Service
   * Developer Guide.
   */
  executionRoleArn?: string;
  /** The Elastic Inference accelerator override for the task. */
  inferenceAcceleratorOverrides?: EcsInferenceAcceleratorOverride[];
  /** The memory override for the task. */
  memory?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that containers in this task can assume. All
   * containers in this task are granted the permissions that are specified in this role. For more
   * information, see IAM Role for Tasks in the Amazon Elastic Container Service Developer Guide.
   */
  taskRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsTaskOverrideSchema: Schema<EcsTaskOverride> = s.object<EcsTaskOverride>(
  {
    containerOverrides: s.optional(s.array(s.lazy(() => ecsContainerOverrideSchema))),
    cpu: s.optional(s.string()),
    ephemeralStorage: s.optional(s.lazy(() => ecsEphemeralStorageSchema)),
    executionRoleArn: s.optional(s.string()),
    inferenceAcceleratorOverrides: s.optional(s.array(s.lazy(() => ecsInferenceAcceleratorOverrideSchema))),
    memory: s.optional(s.string()),
    taskRoleArn: s.optional(s.string()),
    _keysMap: {
      containerOverrides: "ContainerOverrides",
      cpu: "Cpu",
      ephemeralStorage: "EphemeralStorage",
      executionRoleArn: "ExecutionRoleArn",
      inferenceAcceleratorOverrides: "InferenceAcceleratorOverrides",
      memory: "Memory",
      taskRoleArn: "TaskRoleArn",
    },
  },
  { additionalProperties: s.json() },
);
