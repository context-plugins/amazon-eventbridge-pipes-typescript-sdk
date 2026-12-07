import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SelfManagedKafkaAccessConfigurationVpc = {
  /**
   * Specifies the subnets associated with the stream. These subnets must all be in the same VPC.
   * You can specify as many as 16 subnets.
   */
  subnets?: string[];
  /**
   * Specifies the security groups associated with the stream. These security groups must all be in
   * the same VPC. You can specify as many as five security groups.
   */
  securityGroup?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selfManagedKafkaAccessConfigurationVpcSchema: Schema<SelfManagedKafkaAccessConfigurationVpc> =
  s.object<SelfManagedKafkaAccessConfigurationVpc>(
    {
      subnets: s.optional(s.array(s.string())),
      securityGroup: s.optional(s.array(s.string())),
      _keysMap: {
        subnets: "Subnets",
        securityGroup: "SecurityGroup",
      },
    },
    { additionalProperties: s.json() },
  );
