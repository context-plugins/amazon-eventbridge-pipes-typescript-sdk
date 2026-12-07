export { AmazonEventbridgePipesClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Pipes } from "./resources/pipes.js";
export { Tags } from "./resources/tags.js";

export { awsVpcConfigurationSchema, type AwsVpcConfiguration } from "./models/aws-vpc-configuration.js";
export { batchArrayPropertiesSchema, type BatchArrayProperties } from "./models/batch-array-properties.js";
export {
  batchContainerOverridesSchema,
  type BatchContainerOverrides,
} from "./models/batch-container-overrides.js";
export {
  batchEnvironmentVariableSchema,
  type BatchEnvironmentVariable,
} from "./models/batch-environment-variable.js";
export { batchJobDependencySchema, type BatchJobDependency } from "./models/batch-job-dependency.js";
export {
  batchResourceRequirementSchema,
  type BatchResourceRequirement,
} from "./models/batch-resource-requirement.js";
export { batchRetryStrategySchema, type BatchRetryStrategy } from "./models/batch-retry-strategy.js";
export {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./models/capacity-provider-strategy-item.js";
export {
  cloudwatchLogsLogDestinationSchema,
  type CloudwatchLogsLogDestination,
} from "./models/cloudwatch-logs-log-destination.js";
export {
  cloudwatchLogsLogDestinationParametersSchema,
  type CloudwatchLogsLogDestinationParameters,
} from "./models/cloudwatch-logs-log-destination-parameters.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { createPipeResponseSchema, type CreatePipeResponse } from "./models/create-pipe-response.js";
export { deadLetterConfigSchema, type DeadLetterConfig } from "./models/dead-letter-config.js";
export { deletePipeResponseSchema, type DeletePipeResponse } from "./models/delete-pipe-response.js";
export { describePipeResponseSchema, type DescribePipeResponse } from "./models/describe-pipe-response.js";
export { dimensionMappingSchema, type DimensionMapping } from "./models/dimension-mapping.js";
export { ecsContainerOverrideSchema, type EcsContainerOverride } from "./models/ecs-container-override.js";
export { ecsEnvironmentFileSchema, type EcsEnvironmentFile } from "./models/ecs-environment-file.js";
export {
  ecsEnvironmentVariableSchema,
  type EcsEnvironmentVariable,
} from "./models/ecs-environment-variable.js";
export { ecsEphemeralStorageSchema, type EcsEphemeralStorage } from "./models/ecs-ephemeral-storage.js";
export {
  ecsInferenceAcceleratorOverrideSchema,
  type EcsInferenceAcceleratorOverride,
} from "./models/ecs-inference-accelerator-override.js";
export {
  ecsResourceRequirementSchema,
  type EcsResourceRequirement,
} from "./models/ecs-resource-requirement.js";
export { ecsTaskOverrideSchema, type EcsTaskOverride } from "./models/ecs-task-override.js";
export { filterSchema, type Filter } from "./models/filter.js";
export { filterCriteriaSchema, type FilterCriteria } from "./models/filter-criteria.js";
export {
  firehoseLogDestinationSchema,
  type FirehoseLogDestination,
} from "./models/firehose-log-destination.js";
export {
  firehoseLogDestinationParametersSchema,
  type FirehoseLogDestinationParameters,
} from "./models/firehose-log-destination-parameters.js";
export { internalExceptionSchema, type InternalException } from "./models/internal-exception.js";
export {
  internalExceptionErrorSchema,
  type InternalExceptionError,
} from "./models/internal-exception-error.js";
export { listPipesResponseSchema, type ListPipesResponse } from "./models/list-pipes-response.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  mqBrokerAccessCredentialsSchema,
  type MqBrokerAccessCredentials,
} from "./models/mq-broker-access-credentials.js";
export { mskAccessCredentialsSchema, type MskAccessCredentials } from "./models/msk-access-credentials.js";
export {
  multiMeasureAttributeMappingSchema,
  type MultiMeasureAttributeMapping,
} from "./models/multi-measure-attribute-mapping.js";
export { multiMeasureMappingSchema, type MultiMeasureMapping } from "./models/multi-measure-mapping.js";
export { networkConfigurationSchema, type NetworkConfiguration } from "./models/network-configuration.js";
export { notFoundExceptionSchema, type NotFoundException } from "./models/not-found-exception.js";
export {
  notFoundExceptionErrorSchema,
  type NotFoundExceptionError,
} from "./models/not-found-exception-error.js";
export { pipeSchema, type Pipe } from "./models/pipe.js";
export {
  pipeEnrichmentHttpParametersSchema,
  type PipeEnrichmentHttpParameters,
} from "./models/pipe-enrichment-http-parameters.js";
export {
  pipeEnrichmentParametersSchema,
  type PipeEnrichmentParameters,
} from "./models/pipe-enrichment-parameters.js";
export { pipeLogConfigurationSchema, type PipeLogConfiguration } from "./models/pipe-log-configuration.js";
export {
  pipeLogConfigurationParametersSchema,
  type PipeLogConfigurationParameters,
} from "./models/pipe-log-configuration-parameters.js";
export {
  pipeSourceActiveMqBrokerParametersSchema,
  type PipeSourceActiveMqBrokerParameters,
} from "./models/pipe-source-active-mq-broker-parameters.js";
export {
  pipeSourceDynamoDbStreamParametersSchema,
  type PipeSourceDynamoDbStreamParameters,
} from "./models/pipe-source-dynamo-db-stream-parameters.js";
export {
  pipeSourceKinesisStreamParametersSchema,
  type PipeSourceKinesisStreamParameters,
} from "./models/pipe-source-kinesis-stream-parameters.js";
export {
  pipeSourceManagedStreamingKafkaParametersSchema,
  type PipeSourceManagedStreamingKafkaParameters,
} from "./models/pipe-source-managed-streaming-kafka-parameters.js";
export { pipeSourceParametersSchema, type PipeSourceParameters } from "./models/pipe-source-parameters.js";
export {
  pipeSourceRabbitMqBrokerParametersSchema,
  type PipeSourceRabbitMqBrokerParameters,
} from "./models/pipe-source-rabbit-mq-broker-parameters.js";
export {
  pipeSourceSelfManagedKafkaParametersSchema,
  type PipeSourceSelfManagedKafkaParameters,
} from "./models/pipe-source-self-managed-kafka-parameters.js";
export {
  pipeSourceSqsQueueParametersSchema,
  type PipeSourceSqsQueueParameters,
} from "./models/pipe-source-sqs-queue-parameters.js";
export {
  pipeTargetBatchJobParametersSchema,
  type PipeTargetBatchJobParameters,
} from "./models/pipe-target-batch-job-parameters.js";
export {
  pipeTargetCloudWatchLogsParametersSchema,
  type PipeTargetCloudWatchLogsParameters,
} from "./models/pipe-target-cloud-watch-logs-parameters.js";
export {
  pipeTargetEcsTaskParametersSchema,
  type PipeTargetEcsTaskParameters,
} from "./models/pipe-target-ecs-task-parameters.js";
export {
  pipeTargetEventBridgeEventBusParametersSchema,
  type PipeTargetEventBridgeEventBusParameters,
} from "./models/pipe-target-event-bridge-event-bus-parameters.js";
export {
  pipeTargetHttpParametersSchema,
  type PipeTargetHttpParameters,
} from "./models/pipe-target-http-parameters.js";
export {
  pipeTargetKinesisStreamParametersSchema,
  type PipeTargetKinesisStreamParameters,
} from "./models/pipe-target-kinesis-stream-parameters.js";
export {
  pipeTargetLambdaFunctionParametersSchema,
  type PipeTargetLambdaFunctionParameters,
} from "./models/pipe-target-lambda-function-parameters.js";
export { pipeTargetParametersSchema, type PipeTargetParameters } from "./models/pipe-target-parameters.js";
export {
  pipeTargetRedshiftDataParametersSchema,
  type PipeTargetRedshiftDataParameters,
} from "./models/pipe-target-redshift-data-parameters.js";
export {
  pipeTargetSageMakerPipelineParametersSchema,
  type PipeTargetSageMakerPipelineParameters,
} from "./models/pipe-target-sage-maker-pipeline-parameters.js";
export {
  pipeTargetSqsQueueParametersSchema,
  type PipeTargetSqsQueueParameters,
} from "./models/pipe-target-sqs-queue-parameters.js";
export {
  pipeTargetStateMachineParametersSchema,
  type PipeTargetStateMachineParameters,
} from "./models/pipe-target-state-machine-parameters.js";
export {
  pipeTargetTimestreamParametersSchema,
  type PipeTargetTimestreamParameters,
} from "./models/pipe-target-timestream-parameters.js";
export { placementConstraintSchema, type PlacementConstraint } from "./models/placement-constraint.js";
export { placementStrategySchema, type PlacementStrategy } from "./models/placement-strategy.js";
export { s3LogDestinationSchema, type S3LogDestination } from "./models/s3-log-destination.js";
export {
  s3LogDestinationParametersSchema,
  type S3LogDestinationParameters,
} from "./models/s3-log-destination-parameters.js";
export {
  sageMakerPipelineParameterSchema,
  type SageMakerPipelineParameter,
} from "./models/sage-maker-pipeline-parameter.js";
export {
  selfManagedKafkaAccessConfigurationCredentialsSchema,
  type SelfManagedKafkaAccessConfigurationCredentials,
} from "./models/self-managed-kafka-access-configuration-credentials.js";
export {
  selfManagedKafkaAccessConfigurationVpcSchema,
  type SelfManagedKafkaAccessConfigurationVpc,
} from "./models/self-managed-kafka-access-configuration-vpc.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { singleMeasureMappingSchema, type SingleMeasureMapping } from "./models/single-measure-mapping.js";
export { startPipeResponseSchema, type StartPipeResponse } from "./models/start-pipe-response.js";
export { stopPipeResponseSchema, type StopPipeResponse } from "./models/stop-pipe-response.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { updatePipeResponseSchema, type UpdatePipeResponse } from "./models/update-pipe-response.js";
export {
  updatePipeSourceActiveMqBrokerParametersSchema,
  type UpdatePipeSourceActiveMqBrokerParameters,
} from "./models/update-pipe-source-active-mq-broker-parameters.js";
export {
  updatePipeSourceDynamoDbStreamParametersSchema,
  type UpdatePipeSourceDynamoDbStreamParameters,
} from "./models/update-pipe-source-dynamo-db-stream-parameters.js";
export {
  updatePipeSourceKinesisStreamParametersSchema,
  type UpdatePipeSourceKinesisStreamParameters,
} from "./models/update-pipe-source-kinesis-stream-parameters.js";
export {
  updatePipeSourceManagedStreamingKafkaParametersSchema,
  type UpdatePipeSourceManagedStreamingKafkaParameters,
} from "./models/update-pipe-source-managed-streaming-kafka-parameters.js";
export {
  updatePipeSourceParametersSchema,
  type UpdatePipeSourceParameters,
} from "./models/update-pipe-source-parameters.js";
export {
  updatePipeSourceRabbitMqBrokerParametersSchema,
  type UpdatePipeSourceRabbitMqBrokerParameters,
} from "./models/update-pipe-source-rabbit-mq-broker-parameters.js";
export {
  updatePipeSourceSelfManagedKafkaParametersSchema,
  type UpdatePipeSourceSelfManagedKafkaParameters,
} from "./models/update-pipe-source-self-managed-kafka-parameters.js";
export {
  updatePipeSourceSqsQueueParametersSchema,
  type UpdatePipeSourceSqsQueueParameters,
} from "./models/update-pipe-source-sqs-queue-parameters.js";
export { v1PipesRequestSchema, type V1PipesRequest } from "./models/v1-pipes-request.js";
export {
  v1PipesRequestUpdatePipeSchema,
  type V1PipesRequestUpdatePipe,
} from "./models/v1-pipes-request-update-pipe.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./models/validation-exception-field.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";

export {
  CoreError as AmazonEventbridgePipesError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
