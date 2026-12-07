# Reference

> Source: [AmazonEventbridgePipesClient](src/client.ts)

## Pipes

> Source: [Pipes](src/resources/pipes.ts)

<details>
<summary><code>createPipe(request: Pipes.CreatePipeRequest, options?: RequestOptions): ApiPromise&lt;CreatePipeResponse, Pipes.CreatePipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a pipe. Amazon EventBridge Pipes connect event sources to targets and reduces the need for specialized knowledge and integration code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipes.createPipe({ name: "some example string" });
  // TODO: Handle 'response' of type CreatePipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipes.CreatePipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipes.createPipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the pipe. |
| <code>body?</code> | <code>[V1PipesRequest](src/models/v1-pipes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipes.createPipe(request)`

- **OnSuccess**: <code>[CreatePipeResponse](src/models/create-pipe-response.ts)</code>
- **OnError**: throws <code>[Pipes.CreatePipeError](src/resources/pipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipes.createPipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePipeResponse, Pipes.CreatePipeError&gt;</code>, with `result.value` of type <code>[CreatePipeResponse](src/models/create-pipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePipe(request: Pipes.DeletePipeRequest, options?: RequestOptions): ApiPromise&lt;DeletePipeResponse, Pipes.DeletePipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipes.deletePipe({ name: "some example string" });
  // TODO: Handle 'response' of type DeletePipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipes.DeletePipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipes.deletePipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the pipe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipes.deletePipe(request)`

- **OnSuccess**: <code>[DeletePipeResponse](src/models/delete-pipe-response.ts)</code>
- **OnError**: throws <code>[Pipes.DeletePipeError](src/resources/pipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipes.deletePipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePipeResponse, Pipes.DeletePipeError&gt;</code>, with `result.value` of type <code>[DeletePipeResponse](src/models/delete-pipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePipe(request: Pipes.DescribePipeRequest, options?: RequestOptions): ApiPromise&lt;DescribePipeResponse, Pipes.DescribePipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the information about an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipes.describePipe({ name: "some example string" });
  // TODO: Handle 'response' of type DescribePipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipes.DescribePipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipes.describePipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribePipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the pipe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipes.describePipe(request)`

- **OnSuccess**: <code>[DescribePipeResponse](src/models/describe-pipe-response.ts)</code>
- **OnError**: throws <code>[Pipes.DescribePipeError](src/resources/pipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipes.describePipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribePipeResponse, Pipes.DescribePipeError&gt;</code>, with `result.value` of type <code>[DescribePipeResponse](src/models/describe-pipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipes(request?: Pipes.ListPipesRequest, options?: RequestOptions): ApiPromise&lt;ListPipesResponse, Pipes.ListPipesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the pipes associated with this account. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipes.listPipes();
  // TODO: Handle 'response' of type ListPipesResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipes.ListPipesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipes.listPipes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPipesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>namePrefix?</code> | <code>string</code> | A value that will return a subset of the pipes associated with this account. For example, "NamePrefix": "ABC" will return all endpoints with "ABC" in the name. |
| <code>desiredState?</code> | <code>string</code> | The state the pipe should be in. |
| <code>currentState?</code> | <code>string</code> | The state the pipe is in. |
| <code>sourcePrefix?</code> | <code>string</code> | The prefix matching the pipe source. |
| <code>targetPrefix?</code> | <code>string</code> | The prefix matching the pipe target. |
| <code>nextToken?</code> | <code>string</code> | If nextToken is returned, there are more results available. The value of nextToken is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error. |
| <code>limit?</code> | <code>number</code> | The maximum number of pipes to include in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipes.listPipes(request)`

- **OnSuccess**: <code>[ListPipesResponse](src/models/list-pipes-response.ts)</code>
- **OnError**: throws <code>[Pipes.ListPipesError](src/resources/pipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipes.listPipes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPipesResponse, Pipes.ListPipesError&gt;</code>, with `result.value` of type <code>[ListPipesResponse](src/models/list-pipes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startPipe(request: Pipes.StartPipeRequest, options?: RequestOptions): ApiPromise&lt;StartPipeResponse, Pipes.StartPipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start an existing pipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipes.startPipe({ name: "some example string" });
  // TODO: Handle 'response' of type StartPipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipes.StartPipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipes.startPipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartPipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the pipe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipes.startPipe(request)`

- **OnSuccess**: <code>[StartPipeResponse](src/models/start-pipe-response.ts)</code>
- **OnError**: throws <code>[Pipes.StartPipeError](src/resources/pipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipes.startPipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartPipeResponse, Pipes.StartPipeError&gt;</code>, with `result.value` of type <code>[StartPipeResponse](src/models/start-pipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopPipe(request: Pipes.StopPipeRequest, options?: RequestOptions): ApiPromise&lt;StopPipeResponse, Pipes.StopPipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stop an existing pipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipes.stopPipe({ name: "some example string" });
  // TODO: Handle 'response' of type StopPipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipes.StopPipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipes.stopPipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopPipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the pipe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipes.stopPipe(request)`

- **OnSuccess**: <code>[StopPipeResponse](src/models/stop-pipe-response.ts)</code>
- **OnError**: throws <code>[Pipes.StopPipeError](src/resources/pipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipes.stopPipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopPipeResponse, Pipes.StopPipeError&gt;</code>, with `result.value` of type <code>[StopPipeResponse](src/models/stop-pipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePipe(request: Pipes.UpdatePipeRequest, options?: RequestOptions): ApiPromise&lt;UpdatePipeResponse, Pipes.UpdatePipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing pipe. When you call UpdatePipe, EventBridge only the updates fields you have specified in the request; the rest remain unchanged. The exception to this is if you modify any Amazon Web Services-service specific fields in the SourceParameters, EnrichmentParameters, or TargetParameters objects. For example, DynamoDBStreamParameters or EventBridgeEventBusParameters. EventBridge updates the fields in these objects atomically as one and overrides existing values. This is by design, and means that if you don't specify an optional field in one of these Parameters objects, EventBridge sets that field to its system-default value during the update. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipes.updatePipe({ name: "some example string" });
  // TODO: Handle 'response' of type UpdatePipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipes.UpdatePipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipes.updatePipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the pipe. |
| <code>body?</code> | <code>[V1PipesRequestUpdatePipe](src/models/v1-pipes-request-update-pipe.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipes.updatePipe(request)`

- **OnSuccess**: <code>[UpdatePipeResponse](src/models/update-pipe-response.ts)</code>
- **OnError**: throws <code>[Pipes.UpdatePipeError](src/resources/pipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipes.updatePipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePipeResponse, Pipes.UpdatePipeError&gt;</code>, with `result.value` of type <code>[UpdatePipeResponse](src/models/update-pipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the tags associated with a pipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the pipe for which you want to view tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags (key-value pairs) to the specified pipe. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with a pipe that already has tags. If you specify a new tag key, this tag is appended to the list of tags associated with the pipe. If you specify a tag key that is already associated with the pipe, the new tag value that you specify replaces the previous value for that tag. You can associate as many as 50 tags with a pipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the pipe. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified pipes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the pipe. |
| <code>tagKeys</code> | <code>string[]</code> | The list of tag keys to remove from the pipe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgePipesError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

