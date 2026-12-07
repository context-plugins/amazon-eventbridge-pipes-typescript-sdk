import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterCriteriaSchema, type FilterCriteria } from "./filter-criteria.js";
import {
  updatePipeSourceActiveMqBrokerParametersSchema,
  type UpdatePipeSourceActiveMqBrokerParameters,
} from "./update-pipe-source-active-mq-broker-parameters.js";
import {
  updatePipeSourceDynamoDbStreamParametersSchema,
  type UpdatePipeSourceDynamoDbStreamParameters,
} from "./update-pipe-source-dynamo-db-stream-parameters.js";
import {
  updatePipeSourceKinesisStreamParametersSchema,
  type UpdatePipeSourceKinesisStreamParameters,
} from "./update-pipe-source-kinesis-stream-parameters.js";
import {
  updatePipeSourceManagedStreamingKafkaParametersSchema,
  type UpdatePipeSourceManagedStreamingKafkaParameters,
} from "./update-pipe-source-managed-streaming-kafka-parameters.js";
import {
  updatePipeSourceRabbitMqBrokerParametersSchema,
  type UpdatePipeSourceRabbitMqBrokerParameters,
} from "./update-pipe-source-rabbit-mq-broker-parameters.js";
import {
  updatePipeSourceSelfManagedKafkaParametersSchema,
  type UpdatePipeSourceSelfManagedKafkaParameters,
} from "./update-pipe-source-self-managed-kafka-parameters.js";
import {
  updatePipeSourceSqsQueueParametersSchema,
  type UpdatePipeSourceSqsQueueParameters,
} from "./update-pipe-source-sqs-queue-parameters.js";

export type UpdatePipeSourceParameters = {
  filterCriteria?: FilterCriteria;
  kinesisStreamParameters?: UpdatePipeSourceKinesisStreamParameters;
  dynamoDbStreamParameters?: UpdatePipeSourceDynamoDbStreamParameters;
  sqsQueueParameters?: UpdatePipeSourceSqsQueueParameters;
  activeMqBrokerParameters?: UpdatePipeSourceActiveMqBrokerParameters;
  rabbitMqBrokerParameters?: UpdatePipeSourceRabbitMqBrokerParameters;
  managedStreamingKafkaParameters?: UpdatePipeSourceManagedStreamingKafkaParameters;
  selfManagedKafkaParameters?: UpdatePipeSourceSelfManagedKafkaParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePipeSourceParametersSchema: Schema<UpdatePipeSourceParameters> =
  s.object<UpdatePipeSourceParameters>(
    {
      filterCriteria: s.optional(s.lazy(() => filterCriteriaSchema)),
      kinesisStreamParameters: s.optional(s.lazy(() => updatePipeSourceKinesisStreamParametersSchema)),
      dynamoDbStreamParameters: s.optional(s.lazy(() => updatePipeSourceDynamoDbStreamParametersSchema)),
      sqsQueueParameters: s.optional(s.lazy(() => updatePipeSourceSqsQueueParametersSchema)),
      activeMqBrokerParameters: s.optional(s.lazy(() => updatePipeSourceActiveMqBrokerParametersSchema)),
      rabbitMqBrokerParameters: s.optional(s.lazy(() => updatePipeSourceRabbitMqBrokerParametersSchema)),
      managedStreamingKafkaParameters: s.optional(
        s.lazy(() => updatePipeSourceManagedStreamingKafkaParametersSchema),
      ),
      selfManagedKafkaParameters: s.optional(s.lazy(() => updatePipeSourceSelfManagedKafkaParametersSchema)),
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
