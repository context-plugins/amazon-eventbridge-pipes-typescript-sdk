import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterCriteriaSchema, type FilterCriteria } from "./filter-criteria.js";
import {
  pipeSourceActiveMqBrokerParametersSchema,
  type PipeSourceActiveMqBrokerParameters,
} from "./pipe-source-active-mq-broker-parameters.js";
import {
  pipeSourceDynamoDbStreamParametersSchema,
  type PipeSourceDynamoDbStreamParameters,
} from "./pipe-source-dynamo-db-stream-parameters.js";
import {
  pipeSourceKinesisStreamParametersSchema,
  type PipeSourceKinesisStreamParameters,
} from "./pipe-source-kinesis-stream-parameters.js";
import {
  pipeSourceManagedStreamingKafkaParametersSchema,
  type PipeSourceManagedStreamingKafkaParameters,
} from "./pipe-source-managed-streaming-kafka-parameters.js";
import {
  pipeSourceRabbitMqBrokerParametersSchema,
  type PipeSourceRabbitMqBrokerParameters,
} from "./pipe-source-rabbit-mq-broker-parameters.js";
import {
  pipeSourceSelfManagedKafkaParametersSchema,
  type PipeSourceSelfManagedKafkaParameters,
} from "./pipe-source-self-managed-kafka-parameters.js";
import {
  pipeSourceSqsQueueParametersSchema,
  type PipeSourceSqsQueueParameters,
} from "./pipe-source-sqs-queue-parameters.js";

export type PipeSourceParameters = {
  filterCriteria?: FilterCriteria;
  kinesisStreamParameters?: PipeSourceKinesisStreamParameters;
  dynamoDbStreamParameters?: PipeSourceDynamoDbStreamParameters;
  sqsQueueParameters?: PipeSourceSqsQueueParameters;
  activeMqBrokerParameters?: PipeSourceActiveMqBrokerParameters;
  rabbitMqBrokerParameters?: PipeSourceRabbitMqBrokerParameters;
  managedStreamingKafkaParameters?: PipeSourceManagedStreamingKafkaParameters;
  selfManagedKafkaParameters?: PipeSourceSelfManagedKafkaParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeSourceParametersSchema: Schema<PipeSourceParameters> = s.object<PipeSourceParameters>(
  {
    filterCriteria: s.optional(s.lazy(() => filterCriteriaSchema)),
    kinesisStreamParameters: s.optional(s.lazy(() => pipeSourceKinesisStreamParametersSchema)),
    dynamoDbStreamParameters: s.optional(s.lazy(() => pipeSourceDynamoDbStreamParametersSchema)),
    sqsQueueParameters: s.optional(s.lazy(() => pipeSourceSqsQueueParametersSchema)),
    activeMqBrokerParameters: s.optional(s.lazy(() => pipeSourceActiveMqBrokerParametersSchema)),
    rabbitMqBrokerParameters: s.optional(s.lazy(() => pipeSourceRabbitMqBrokerParametersSchema)),
    managedStreamingKafkaParameters: s.optional(
      s.lazy(() => pipeSourceManagedStreamingKafkaParametersSchema),
    ),
    selfManagedKafkaParameters: s.optional(s.lazy(() => pipeSourceSelfManagedKafkaParametersSchema)),
    _keysMap: {
      filterCriteria: "FilterCriteria",
      kinesisStreamParameters: "KinesisStreamParameters",
      dynamoDbStreamParameters: "DynamoDBStreamParameters",
      sqsQueueParameters: "SqsQueueParameters",
      activeMqBrokerParameters: "ActiveMQBrokerParameters",
      rabbitMqBrokerParameters: "RabbitMQBrokerParameters",
      managedStreamingKafkaParameters: "ManagedStreamingKafkaParameters",
      selfManagedKafkaParameters: "SelfManagedKafkaParameters",
    },
  },
  { additionalProperties: s.json() },
);
