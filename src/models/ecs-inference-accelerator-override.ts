import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcsInferenceAcceleratorOverride = {
  /**
   * The Elastic Inference accelerator device name to override for the task. This parameter must
   * match a deviceName specified in the task definition.
   */
  deviceName?: string;
  /** The Elastic Inference accelerator type to use. */
  deviceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsInferenceAcceleratorOverrideSchema: Schema<EcsInferenceAcceleratorOverride> =
  s.object<EcsInferenceAcceleratorOverride>(
    {
      deviceName: s.optional(s.string()),
      deviceType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
