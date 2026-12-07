import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsVpcConfiguration = {
  /**
   * Specifies the subnets associated with the task. These subnets must all be in the same VPC. You
   * can specify as many as 16 subnets.
   */
  subnets: string[];
  /**
   * Specifies the security groups associated with the task. These security groups must all be in
   * the same VPC. You can specify as many as five security groups. If you do not specify a security
   * group, the default security group for the VPC is used.
   */
  securityGroups?: string[];
  /**
   * Specifies whether the task's elastic network interface receives a public IP address. You can
   * specify ENABLED only when LaunchType in EcsParameters is set to FARGATE.
   */
  assignPublicIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsVpcConfigurationSchema: Schema<AwsVpcConfiguration> = s.object<AwsVpcConfiguration>(
  {
    subnets: s.array(s.string()),
    securityGroups: s.optional(s.array(s.string())),
    assignPublicIp: s.optional(s.string()),
    _keysMap: {
      subnets: "Subnets",
      securityGroups: "SecurityGroups",
      assignPublicIp: "AssignPublicIp",
    },
  },
  { additionalProperties: s.json() },
);
