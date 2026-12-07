import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcsEnvironmentFile = {
  /** The file type to use. The only supported value is s3. */
  type: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 object containing the environment variable
   * file.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsEnvironmentFileSchema: Schema<EcsEnvironmentFile> = s.object<EcsEnvironmentFile>(
  {
    type: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
