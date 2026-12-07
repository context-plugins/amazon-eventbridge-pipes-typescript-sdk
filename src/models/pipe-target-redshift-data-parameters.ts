import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipeTargetRedshiftDataParameters = {
  /**
   * The name or ARN of the secret that enables access to the database. Required when authenticating
   * using Secrets Manager.
   */
  secretManagerArn?: string;
  /** The name of the database. Required when authenticating using temporary credentials. */
  database: string;
  /** The database user name. Required when authenticating using temporary credentials. */
  dbUser?: string;
  /**
   * The name of the SQL statement. You can name the SQL statement when you create it to identify
   * the query.
   */
  statementName?: string;
  /** Indicates whether to send an event back to EventBridge after the SQL statement runs. */
  withEvent?: boolean;
  /** The SQL statement text to run. */
  sqls: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetRedshiftDataParametersSchema: Schema<PipeTargetRedshiftDataParameters> =
  s.object<PipeTargetRedshiftDataParameters>(
    {
      secretManagerArn: s.optional(s.string()),
      database: s.string(),
      dbUser: s.optional(s.string()),
      statementName: s.optional(s.string()),
      withEvent: s.optional(s.boolean()),
      sqls: s.array(s.string()),
      _keysMap: {
        secretManagerArn: "SecretManagerArn",
        database: "Database",
        dbUser: "DbUser",
        statementName: "StatementName",
        withEvent: "WithEvent",
        sqls: "Sqls",
      },
    },
    { additionalProperties: s.json() },
  );
