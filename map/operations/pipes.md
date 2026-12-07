<!-- Generated file — do not edit; regenerated with the SDK. -->

# Pipes — operations

Accessor: `client.pipes` · Source: `src/resources/pipes.ts` · 7 operations · Request and error types: namespace `Pipes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge-pipes`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPipe

- **Signature**: `createPipe(request: Pipes.CreatePipeRequest, options?: RequestOptions): ApiPromise<CreatePipeResponse, Pipes.CreatePipeError>`
- **Wire**: `POST /v1/pipes/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePipeResponse`
- **Error**: `AmazonEventbridgePipesError` with `kind: "api"`, an instance of `Pipes.CreatePipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipes.CreatePipeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `V1PipesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1PipesRequest` | `v1PipesRequestSchema` | `src/models/v1-pipes-request.ts` |
| `CreatePipeResponse` | `createPipeResponseSchema` | `src/models/create-pipe-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deletePipe

- **Signature**: `deletePipe(request: Pipes.DeletePipeRequest, options?: RequestOptions): ApiPromise<DeletePipeResponse, Pipes.DeletePipeError>`
- **Wire**: `DELETE /v1/pipes/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePipeResponse`
- **Error**: `AmazonEventbridgePipesError` with `kind: "api"`, an instance of `Pipes.DeletePipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"notFoundException"` [404] `NotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipes.DeletePipeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePipeResponse` | `deletePipeResponseSchema` | `src/models/delete-pipe-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describePipe

- **Signature**: `describePipe(request: Pipes.DescribePipeRequest, options?: RequestOptions): ApiPromise<DescribePipeResponse, Pipes.DescribePipeError>`
- **Wire**: `GET /v1/pipes/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePipeResponse`
- **Error**: `AmazonEventbridgePipesError` with `kind: "api"`, an instance of `Pipes.DescribePipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"notFoundException"` [404] `NotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipes.DescribePipeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePipeResponse` | `describePipeResponseSchema` | `src/models/describe-pipe-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPipes

- **Signature**: `listPipes(request?: Pipes.ListPipesRequest, options?: RequestOptions): ApiPromise<ListPipesResponse, Pipes.ListPipesError>`
- **Wire**: `GET /v1/pipes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPipesResponse`
- **Error**: `AmazonEventbridgePipesError` with `kind: "api"`, an instance of `Pipes.ListPipesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalException"` [500] `InternalException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipes.ListPipesRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `namePrefix` | `query` | `NamePrefix` | `string` | no |
| `desiredState` | `query` | `DesiredState` | `string` | no |
| `currentState` | `query` | `CurrentState` | `string` | no |
| `sourcePrefix` | `query` | `SourcePrefix` | `string` | no |
| `targetPrefix` | `query` | `TargetPrefix` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `limit` | `query` | `Limit` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPipesResponse` | `listPipesResponseSchema` | `src/models/list-pipes-response.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startPipe

- **Signature**: `startPipe(request: Pipes.StartPipeRequest, options?: RequestOptions): ApiPromise<StartPipeResponse, Pipes.StartPipeError>`
- **Wire**: `POST /v1/pipes/{Name}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartPipeResponse`
- **Error**: `AmazonEventbridgePipesError` with `kind: "api"`, an instance of `Pipes.StartPipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"notFoundException"` [404] `NotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipes.StartPipeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartPipeResponse` | `startPipeResponseSchema` | `src/models/start-pipe-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopPipe

- **Signature**: `stopPipe(request: Pipes.StopPipeRequest, options?: RequestOptions): ApiPromise<StopPipeResponse, Pipes.StopPipeError>`
- **Wire**: `POST /v1/pipes/{Name}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopPipeResponse`
- **Error**: `AmazonEventbridgePipesError` with `kind: "api"`, an instance of `Pipes.StopPipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"notFoundException"` [404] `NotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipes.StopPipeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopPipeResponse` | `stopPipeResponseSchema` | `src/models/stop-pipe-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updatePipe

- **Signature**: `updatePipe(request: Pipes.UpdatePipeRequest, options?: RequestOptions): ApiPromise<UpdatePipeResponse, Pipes.UpdatePipeError>`
- **Wire**: `PUT /v1/pipes/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePipeResponse`
- **Error**: `AmazonEventbridgePipesError` with `kind: "api"`, an instance of `Pipes.UpdatePipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"notFoundException"` [404] `NotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipes.UpdatePipeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `V1PipesRequestUpdatePipe` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1PipesRequestUpdatePipe` | `v1PipesRequestUpdatePipeSchema` | `src/models/v1-pipes-request-update-pipe.ts` |
| `UpdatePipeResponse` | `updatePipeResponseSchema` | `src/models/update-pipe-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

