import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityProviderStrategyItem = {
  /** The short name of the capacity provider. */
  capacityProvider: string;
  /**
   * The weight value designates the relative percentage of the total number of tasks launched that
   * should use the specified capacity provider. The weight value is taken into consideration after
   * the base value, if defined, is satisfied.
   */
  weight?: number;
  /**
   * The base value designates how many tasks, at a minimum, to run on the specified capacity
   * provider. Only one capacity provider in a capacity provider strategy can have a base defined.
   * If no value is specified, the default value of 0 is used.
   */
  base?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityProviderStrategyItemSchema: Schema<CapacityProviderStrategyItem> =
  s.object<CapacityProviderStrategyItem>(
    {
      capacityProvider: s.string(),
      weight: s.optional(s.int()),
      base: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
