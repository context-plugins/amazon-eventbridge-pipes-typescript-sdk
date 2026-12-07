import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipeTargetEventBridgeEventBusParameters = {
  /**
   * The URL subdomain of the endpoint. For example, if the URL for Endpoint is
   * https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is abcde.veo.
   */
  endpointId?: string;
  /**
   * A free-form string, with a maximum of 128 characters, used to decide what fields to expect in
   * the event detail.
   */
  detailType?: string;
  /** The source of the event. */
  source?: string;
  /**
   * Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event
   * primarily concerns. Any number, including zero, may be present.
   */
  resources?: string[];
  /**
   * The time stamp of the event, per RFC3339. If no time stamp is provided, the time stamp of the
   * PutEvents call is used.
   */
  time?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeTargetEventBridgeEventBusParametersSchema: Schema<PipeTargetEventBridgeEventBusParameters> =
  s.object<PipeTargetEventBridgeEventBusParameters>(
    {
      endpointId: s.optional(s.string()),
      detailType: s.optional(s.string()),
      source: s.optional(s.string()),
      resources: s.optional(s.array(s.string())),
      time: s.optional(s.string()),
      _keysMap: {
        endpointId: "EndpointId",
        detailType: "DetailType",
        source: "Source",
        resources: "Resources",
        time: "Time",
      },
    },
    { additionalProperties: s.json() },
  );
