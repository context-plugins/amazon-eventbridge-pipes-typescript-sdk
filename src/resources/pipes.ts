import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createPipeResponseSchema, type CreatePipeResponse } from "../models/create-pipe-response.js";
import { deletePipeResponseSchema, type DeletePipeResponse } from "../models/delete-pipe-response.js";
import { describePipeResponseSchema, type DescribePipeResponse } from "../models/describe-pipe-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import { listPipesResponseSchema, type ListPipesResponse } from "../models/list-pipes-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { startPipeResponseSchema, type StartPipeResponse } from "../models/start-pipe-response.js";
import { stopPipeResponseSchema, type StopPipeResponse } from "../models/stop-pipe-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updatePipeResponseSchema, type UpdatePipeResponse } from "../models/update-pipe-response.js";
import {
  v1PipesRequestUpdatePipeSchema,
  type V1PipesRequestUpdatePipe,
} from "../models/v1-pipes-request-update-pipe.js";
import { v1PipesRequestSchema, type V1PipesRequest } from "../models/v1-pipes-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Pipes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Pipe
   *
   * @remarks
   * Create a pipe. Amazon EventBridge Pipes connect event sources to targets and reduces the need
   * for specialized knowledge and integration code.
   *
   * @returns Success
   *
   * @throws {@link Pipes.CreatePipeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgePipesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPipe(
    request: Pipes.CreatePipeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePipeResponse, Pipes.CreatePipeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/pipes/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => v1PipesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createPipeResponseSchema },
        errorFactory: Pipes.CreatePipeError,
      },
      options,
    );
  }

  /**
   * Delete Pipe
   *
   * @remarks
   * Delete an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the
   * Amazon EventBridge User Guide.
   *
   * @returns Success
   *
   * @throws {@link Pipes.DeletePipeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgePipesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePipe(
    request: Pipes.DeletePipeRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePipeResponse, Pipes.DeletePipeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/pipes/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePipeResponseSchema },
        errorFactory: Pipes.DeletePipeError,
      },
      options,
    );
  }

  /**
   * Describe Pipe
   *
   * @remarks
   * Get the information about an existing pipe. For more information about pipes, see Amazon
   * EventBridge Pipes in the Amazon EventBridge User Guide.
   *
   * @returns Success
   *
   * @throws {@link Pipes.DescribePipeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgePipesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePipe(
    request: Pipes.DescribePipeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribePipeResponse, Pipes.DescribePipeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/pipes/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describePipeResponseSchema },
        errorFactory: Pipes.DescribePipeError,
      },
      options,
    );
  }

  /**
   * List Pipes
   *
   * @remarks
   * Get the pipes associated with this account. For more information about pipes, see Amazon
   * EventBridge Pipes in the Amazon EventBridge User Guide.
   *
   * @returns Success
   *
   * @throws {@link Pipes.ListPipesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgePipesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipes(
    request: Pipes.ListPipesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPipesResponse, Pipes.ListPipesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/pipes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NamePrefix", value: request.namePrefix, schema: s.optional(s.string()) },
          { name: "DesiredState", value: request.desiredState, schema: s.optional(s.string()) },
          { name: "CurrentState", value: request.currentState, schema: s.optional(s.string()) },
          { name: "SourcePrefix", value: request.sourcePrefix, schema: s.optional(s.string()) },
          { name: "TargetPrefix", value: request.targetPrefix, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "Limit", value: request.limit, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPipesResponseSchema },
        errorFactory: Pipes.ListPipesError,
      },
      options,
    );
  }

  /**
   * Start Pipe
   *
   * @remarks
   * Start an existing pipe.
   *
   * @returns Success
   *
   * @throws {@link Pipes.StartPipeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgePipesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startPipe(
    request: Pipes.StartPipeRequest,
    options?: RequestOptions,
  ): ApiPromise<StartPipeResponse, Pipes.StartPipeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/pipes/{Name}/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startPipeResponseSchema },
        errorFactory: Pipes.StartPipeError,
      },
      options,
    );
  }

  /**
   * Stop Pipe
   *
   * @remarks
   * Stop an existing pipe.
   *
   * @returns Success
   *
   * @throws {@link Pipes.StopPipeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgePipesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopPipe(
    request: Pipes.StopPipeRequest,
    options?: RequestOptions,
  ): ApiPromise<StopPipeResponse, Pipes.StopPipeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/pipes/{Name}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopPipeResponseSchema },
        errorFactory: Pipes.StopPipeError,
      },
      options,
    );
  }

  /**
   * Update Pipe
   *
   * @remarks
   * Update an existing pipe. When you call UpdatePipe, EventBridge only the updates fields you have
   * specified in the request; the rest remain unchanged. The exception to this is if you modify any
   * Amazon Web Services-service specific fields in the SourceParameters, EnrichmentParameters, or
   * TargetParameters objects. For example, DynamoDBStreamParameters or
   * EventBridgeEventBusParameters. EventBridge updates the fields in these objects atomically as
   * one and overrides existing values. This is by design, and means that if you don't specify an
   * optional field in one of these Parameters objects, EventBridge sets that field to its
   * system-default value during the update. For more information about pipes, see Amazon
   * EventBridge Pipes in the Amazon EventBridge User Guide.
   *
   * @returns Success
   *
   * @throws {@link Pipes.UpdatePipeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgePipesError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePipe(
    request: Pipes.UpdatePipeRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePipeResponse, Pipes.UpdatePipeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/pipes/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1PipesRequestUpdatePipeSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePipeResponseSchema },
        errorFactory: Pipes.UpdatePipeError,
      },
      options,
    );
  }
}

export namespace Pipes {
  export type CreatePipeRequest = {
    /** The name of the pipe. */
    name: string;
    body?: V1PipesRequest;
  };

  export class CreatePipeError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePipeError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeletePipeRequest = {
    /** The name of the pipe. */
    name: string;
  };

  export class DeletePipeError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePipeError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribePipeRequest = {
    /** The name of the pipe. */
    name: string;
  };

  export class DescribePipeError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePipeError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListPipesRequest = {
    /**
     * A value that will return a subset of the pipes associated with this account. For example,
     * "NamePrefix": "ABC" will return all endpoints with "ABC" in the name.
     */
    namePrefix?: string;
    /** The state the pipe should be in. */
    desiredState?: string;
    /** The state the pipe is in. */
    currentState?: string;
    /** The prefix matching the pipe source. */
    sourcePrefix?: string;
    /** The prefix matching the pipe target. */
    targetPrefix?: string;
    /**
     * If nextToken is returned, there are more results available. The value of nextToken is a
     * unique pagination token for each page. Make the call again using the returned token to
     * retrieve the next page. Keep all other arguments unchanged. Each pagination token expires
     * after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.
     */
    nextToken?: string;
    /** The maximum number of pipes to include in the response. */
    limit?: number;
  };

  export class ListPipesError extends ApiError {
    declare readonly payload:
      | Declared<"internalException", InternalException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPipesError> = [
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartPipeRequest = {
    /** The name of the pipe. */
    name: string;
  };

  export class StartPipeError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartPipeError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StopPipeRequest = {
    /** The name of the pipe. */
    name: string;
  };

  export class StopPipeError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopPipeError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdatePipeRequest = {
    /** The name of the pipe. */
    name: string;
    body?: V1PipesRequestUpdatePipe;
  };

  export class UpdatePipeError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePipeError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
