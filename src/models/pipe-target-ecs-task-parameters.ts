import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import { ecsTaskOverrideSchema, type EcsTaskOverride } from "./ecs-task-override.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { placementConstraintSchema, type PlacementConstraint } from "./placement-constraint.js";
import { placementStrategySchema, type PlacementStrategy } from "./placement-strategy.js";
import { tagSchema, type Tag } from "./tag.js";

export type PipeTargetEcsTaskParameters = {
  /** The ARN of the task definition to use if the event target is an Amazon ECS task. */
  taskDefinitionArn: string;
  /** The number of tasks to create based on TaskDefinition. The default is 1. */
  taskCount?: number;
  /**
   * Specifies the launch type on which your task is running. The launch type that you specify here
   * must match one of the launch type (compatibilities) of the target task. The FARGATE value is
   * supported only in the Regions where Fargate with Amazon ECS is supported. For more information,
   * see Fargate on Amazon ECS in the Amazon Elastic Container Service Developer Guide.
   */
  launchType?: string;
  networkConfiguration?: NetworkConfiguration;
  /**
   * Specifies the platform version for the task. Specify only the numeric portion of the platform
   * version, such as 1.1.0. This structure is used only if LaunchType is FARGATE. For more
   * information about valid platform versions, see Fargate Platform Versions in the Amazon Elastic
   * Container Service Developer Guide.
   */
  platformVersion?: string;
  /** Specifies an Amazon ECS task group for the task. The maximum length is 255 characters. */
  group?: string;
  /**
   * The capacity provider strategy to use for the task. If a capacityProviderStrategy is specified,
   * the launchType parameter must be omitted. If no capacityProviderStrategy or launchType is
   * specified, the defaultCapacityProviderStrategy for the cluster is used.
   */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  /**
   * Specifies whether to enable Amazon ECS managed tags for the task. For more information, see
   * Tagging Your Amazon ECS Resources in the Amazon Elastic Container Service Developer Guide.
   */
  enableEcsManagedTags?: boolean;
  /**
   * Whether or not to enable the execute command functionality for the containers in this task. If
   * true, this enables execute command functionality on all containers in the task.
   */
  enableExecuteCommand?: boolean;
  /**
   * An array of placement constraint objects to use for the task. You can specify up to 10
   * constraints per task (including constraints in the task definition and those specified at
   * runtime).
   */
  placementConstraints?: PlacementConstraint[];
  /**
   * The placement strategy objects to use for the task. You can specify a maximum of five strategy
   * rules per task.
   */
  placementStrategy?: PlacementStrategy[];
  /**
   * Specifies whether to propagate the tags from the task definition to the task. If no value is
   * specified, the tags are not propagated. Tags can only be propagated to the task during task
   * creation. To add tags to a task after task creation, use the TagResource API action.
   */
  propagateTags?: string;
  /** The reference ID to use for the task. */
  referenceId?: string;
  overrides?: EcsTaskOverride;
  /**
   * The metadata that you apply to the task to help you categorize and organize them. Each tag
   * consists of a key and an optional value, both of which you define. To learn more, see RunTask
   * in the Amazon ECS API Reference.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetEcsTaskParametersSchema: Schema<PipeTargetEcsTaskParameters> =
  s.object<PipeTargetEcsTaskParameters>(
    {
      taskDefinitionArn: s.string(),
      taskCount: s.optional(s.int()),
      launchType: s.optional(s.string()),
      networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
      platformVersion: s.optional(s.string()),
      group: s.optional(s.string()),
      capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
      enableEcsManagedTags: s.optional(s.boolean()),
      enableExecuteCommand: s.optional(s.boolean()),
      placementConstraints: s.optional(s.array(s.lazy(() => placementConstraintSchema))),
      placementStrategy: s.optional(s.array(s.lazy(() => placementStrategySchema))),
      propagateTags: s.optional(s.string()),
      referenceId: s.optional(s.string()),
      overrides: s.optional(s.lazy(() => ecsTaskOverrideSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        taskDefinitionArn: "TaskDefinitionArn",
        taskCount: "TaskCount",
        launchType: "LaunchType",
        networkConfiguration: "NetworkConfiguration",
        platformVersion: "PlatformVersion",
        group: "Group",
        capacityProviderStrategy: "CapacityProviderStrategy",
        enableEcsManagedTags: "EnableECSManagedTags",
        enableExecuteCommand: "EnableExecuteCommand",
        placementConstraints: "PlacementConstraints",
        placementStrategy: "PlacementStrategy",
        propagateTags: "PropagateTags",
        referenceId: "ReferenceId",
        overrides: "Overrides",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
