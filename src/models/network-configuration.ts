import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsVpcConfigurationSchema, type AwsVpcConfiguration } from "./aws-vpc-configuration.js";

export type NetworkConfiguration = {
  awsvpcConfiguration?: AwsVpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkConfigurationSchema: Schema<NetworkConfiguration> = s.object<NetworkConfiguration>(
  {
    awsvpcConfiguration: s.optional(s.lazy(() => awsVpcConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
