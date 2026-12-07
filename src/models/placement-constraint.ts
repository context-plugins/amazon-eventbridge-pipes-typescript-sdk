import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlacementConstraint = {
  /**
   * The type of constraint. Use distinctInstance to ensure that each task in a particular group is
   * running on a different container instance. Use memberOf to restrict the selection to a group of
   * valid candidates.
   */
  type?: string;
  /**
   * A cluster query language expression to apply to the constraint. You cannot specify an
   * expression if the constraint type is distinctInstance. To learn more, see Cluster Query
   * Language in the Amazon Elastic Container Service Developer Guide.
   */
  expression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementConstraintSchema: Schema<PlacementConstraint> = s.object<PlacementConstraint>(
  {
    type: s.optional(s.string()),
    expression: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
