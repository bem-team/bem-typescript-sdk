// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as CallsAPI from './calls';
import * as ErrorsAPI from './errors';
import * as OutputsAPI from './outputs';
import * as FunctionsAPI from './functions/functions';
import * as StructuredMemoryAPI from './structured-memory/structured-memory';
import { APIPromise } from '../core/api-promise';
import { CallsPage, type CallsPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * The Calls API provides a unified interface for invoking both **Workflows** and **Functions**.
 *
 * Use this API when you want to:
 * - Execute a complete workflow that chains multiple functions together
 * - Call a single function directly without defining a workflow
 * - Submit batch requests with multiple inputs in a single API call
 * - Track execution status using call reference IDs
 *
 * **Key Difference**: Calls vs Function Calls
 * - **Calls API** (`/v3/calls`): High-level API for invoking workflows or functions by name/ID. Supports batch processing and workflow orchestration.
 * - **Function Calls API** (`/v3/functions/{functionName}/call`): Direct function invocation with function-type-specific arguments. Better for granular control over individual function calls.
 */
export class Calls extends APIResource {
  /**
   * **Retrieve a workflow call by ID.**
   *
   * Returns the full call object including status, workflow details, terminal
   * outputs, and terminal errors. `outputs` and `errors` are both populated once the
   * call finishes — they are not mutually exclusive (a partially-completed workflow
   * may have both).
   *
   * ## Status
   *
   * | Status      | Description                                                 |
   * | ----------- | ----------------------------------------------------------- |
   * | `pending`   | Queued, not yet started                                     |
   * | `running`   | Currently executing                                         |
   * | `completed` | All enclosed function calls finished without errors         |
   * | `failed`    | One or more enclosed function calls produced an error event |
   *
   * Poll this endpoint or configure a webhook subscription to detect completion.
   */
  retrieve(callID: string, options?: RequestOptions): APIPromise<CallGetResponse> {
    return this._client.get(path`/v3/calls/${callID}`, options);
  }

  /**
   * **List workflow calls with filtering and pagination.**
   *
   * Returns calls created via `POST /v3/workflows/{workflowName}/call`.
   *
   * ## Filtering
   *
   * - `callIDs`: Specific call identifiers
   * - `referenceIDs`: Your custom reference IDs
   * - `workflowIDs` / `workflowNames`: Filter by workflow
   * - `functionIDs` / `functionNames`: Filter by function (function calls only)
   * - `callTypes`: Restrict to workflow calls or to function calls
   *
   * ## Pagination
   *
   * Use `startingAfter` and `endingBefore` cursors with a default limit of 50.
   */
  list(
    query: CallListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<CallsCallsPage, Call> {
    return this._client.getAPIList('/v3/calls', CallsPage<Call>, { query, ...options });
  }

  /**
   * **Retrieve the full execution trace of a workflow call.**
   *
   * Returns all function calls and events emitted during the call as flat arrays.
   * The DAG can be reconstructed using `FunctionCallResponseBase.sourceEventID` (the
   * event that spawned each function call) and each event's `functionCallID` (the
   * function call that emitted it).
   *
   * ## Graph structure
   *
   * - A function call with no `sourceEventID` is the root.
   * - An event's `functionCallID` points to the function call that emitted it.
   * - A function call's `sourceEventID` points to the event that triggered it.
   * - `workflowNodeName` identifies the DAG node; `incomingDestinationName`
   *   identifies the labelled outlet used to reach this call (absent for unlabelled
   *   edges and root calls).
   *
   * The trace is available as soon as the call exists and grows as execution
   * proceeds.
   */
  retrieveTrace(callID: string, options?: RequestOptions): APIPromise<CallRetrieveTraceResponse> {
    return this._client.get(path`/v3/calls/${callID}/trace`, options);
  }
}

export type CallsCallsPage = CallsPage<Call>;

/**
 * A call returned by the V3 API.
 *
 * Compared to the V2 `Call` model:
 *
 * - Terminal outputs are split into `outputs` (non-error events) and `errors`
 *   (error events)
 * - The deprecated `functionCalls` field is removed (use
 *   `GET /v3/calls/{callID}/trace`)
 * - `url` and `traceUrl` hint fields are included for resource discovery
 *
 * Most calls are workflow calls, and `POST /v3/workflows/{workflowName}/call` only
 * ever creates those. `GET /v3/calls` and `GET /v3/calls/{callID}` also return
 * direct and adhoc function calls, which carry the function-scoped fields instead
 * of the workflow-scoped ones — read `callType` to tell them apart.
 */
export interface Call {
  /**
   * Unique identifier of the call.
   */
  callID: string;

  /**
   * What kind of call this is. Always present.
   *
   * - `workflow` — created by `POST /v3/workflows/{workflowName}/call`; carries the
   *   `workflow*` fields.
   * - `direct_function` / `adhoc_function` — a call against a single function;
   *   carries the `function*` fields instead.
   */
  callType: 'workflow' | 'direct_function' | 'adhoc_function';

  /**
   * The date and time the call was created.
   */
  createdAt: string;

  /**
   * Terminal error events of this call. Workflow calls are not atomic — `errors` and
   * `outputs` may both be non-empty if some enclosed function calls succeeded and
   * others failed.
   *
   * Retrieve individual errors via `GET /v3/errors/{eventID}`.
   */
  errors: Array<ErrorsAPI.ErrorEvent>;

  /**
   * Terminal non-error outputs of this call: primary events (non-split-collection)
   * that did not trigger any downstream function calls. Workflow calls are not
   * atomic — `outputs` and `errors` may both be non-empty if some enclosed function
   * calls succeeded and others failed.
   *
   * Each element is a polymorphic event object; inspect `eventType` to determine the
   * type. Retrieve individual outputs via `GET /v3/outputs/{eventID}`.
   */
  outputs: Array<OutputsAPI.Event>;

  /**
   * Hint URL for the full execution trace: `GET /v3/calls/{callID}/trace`.
   */
  traceUrl: string;

  /**
   * Hint URL for retrieving this call: `GET /v3/calls/{callID}`.
   */
  url: string;

  /**
   * Your reference ID for this call, propagated from the original request.
   */
  callReferenceID?: string;

  /**
   * The date and time the call finished. Only set once status is `completed` or
   * `failed`.
   */
  finishedAt?: string;

  /**
   * Unique identifier of the function. Only set for function calls.
   */
  functionID?: string;

  /**
   * Name of the function. Only set for function calls.
   */
  functionName?: string;

  /**
   * The type of the function.
   */
  functionType?: FunctionsAPI.FunctionType;

  /**
   * Version number of the function. Only set for function calls.
   */
  functionVersionNum?: number;

  /**
   * Input to the main function call.
   */
  input?: Call.Input;

  /**
   * Status of call.
   */
  status?: 'pending' | 'running' | 'completed' | 'failed';

  /**
   * Unique identifier of the workflow. Only set when `callType` is `workflow`.
   */
  workflowID?: string;

  /**
   * Name of the workflow. Only set when `callType` is `workflow`.
   */
  workflowName?: string;

  /**
   * Version number of the workflow. Only set when `callType` is `workflow`.
   */
  workflowVersionNum?: number;
}

export namespace Call {
  /**
   * Input to the main function call.
   */
  export interface Input {
    batchFiles?: Input.BatchFiles;

    singleFile?: Input.SingleFile;
  }

  export namespace Input {
    export interface BatchFiles {
      inputs?: Array<BatchFiles.Input>;
    }

    export namespace BatchFiles {
      export interface Input {
        /**
         * Input type of the file
         */
        inputType?: string;

        /**
         * Item reference ID
         */
        itemReferenceID?: string;

        /**
         * Presigned S3 URL for the file
         */
        s3URL?: string;

        /**
         * Caller-supplied label for this document (max 1000 characters), echoed back from
         * the request.
         */
        tag?: string;
      }
    }

    export interface SingleFile {
      /**
       * Input type of the file
       */
      inputType?: string;

      /**
       * Presigned S3 URL for the file
       */
      s3URL?: string;
    }
  }
}

export interface CallGetResponse {
  /**
   * A call returned by the V3 API.
   *
   * Compared to the V2 `Call` model:
   *
   * - Terminal outputs are split into `outputs` (non-error events) and `errors`
   *   (error events)
   * - The deprecated `functionCalls` field is removed (use
   *   `GET /v3/calls/{callID}/trace`)
   * - `url` and `traceUrl` hint fields are included for resource discovery
   *
   * Most calls are workflow calls, and `POST /v3/workflows/{workflowName}/call` only
   * ever creates those. `GET /v3/calls` and `GET /v3/calls/{callID}` also return
   * direct and adhoc function calls, which carry the function-scoped fields instead
   * of the workflow-scoped ones — read `callType` to tell them apart.
   */
  call?: Call;

  /**
   * Error message if the call retrieval failed, or if the call itself failed when
   * using `wait=true`.
   */
  error?: string;
}

/**
 * What a workflow call read from memory: its selectors and the entries they
 * resolved to when bem accepted the call. Present only on calls of a workflow with
 * a Read Memory node.
 *
 * The Extract that the Read Memory node feeds receives these entries as context.
 * An evaluation of that Extract's output runs without the Read Capture.
 */
export interface CallReadCapture {
  /**
   * The entries the selectors resolved to: at most 20.
   */
  entries: Array<StructuredMemoryAPI.MemoryEntrySnapshot>;

  /**
   * The call's selectors in normalized form, for example
   * `bem://memory/buckets/supplier-1042?kind=invoice`. They can differ in form from
   * the strings the call sent.
   */
  selectors: Array<string>;
}

/**
 * Response from `GET /v3/calls/{callID}/trace`.
 *
 * Contains the full execution DAG as flat arrays of function calls and events.
 * Reconstruct the graph using `FunctionCallResponseBase.sourceEventID` (the event
 * that spawned each function call) and each event's `functionCallID` (the function
 * call that emitted it).
 */
export interface CallRetrieveTraceResponse {
  /**
   * Error message if trace retrieval failed.
   */
  error?: string;

  /**
   * Full execution DAG of a call as flat arrays. Reconstruct the graph using
   * FunctionCallResponseBase.sourceEventID and each event's functionCallID.
   */
  trace?: CallRetrieveTraceResponse.Trace;
}

export namespace CallRetrieveTraceResponse {
  /**
   * Full execution DAG of a call as flat arrays. Reconstruct the graph using
   * FunctionCallResponseBase.sourceEventID and each event's functionCallID.
   */
  export interface Trace {
    /**
     * All events emitted within this call, polymorphic by eventType.
     */
    events: Array<unknown>;

    /**
     * All function calls executed within this call.
     */
    functionCalls: Array<Trace.FunctionCall>;

    /**
     * What the call read from Structured Memory. Present only for a call of a workflow
     * with a Read Memory node.
     */
    readCapture?: CallsAPI.CallReadCapture;
  }

  export namespace Trace {
    export interface FunctionCall {
      /**
       * Unique identifier for this function call
       */
      functionCallID: string;

      /**
       * ID of the function that was called
       */
      functionID: string;

      /**
       * Name of the function that was called
       */
      functionName: string;

      /**
       * User-provided reference ID for tracking
       */
      referenceID: string;

      /**
       * The date and time this function call started.
       */
      startedAt: string;

      /**
       * The status of the action.
       */
      status: 'pending' | 'running' | 'completed' | 'failed';

      /**
       * The type of the function.
       */
      type: FunctionsAPI.FunctionType;

      /**
       * Array of activity steps for this function call
       */
      activity?: Array<FunctionCall.Activity>;

      /**
       * The date and time this function call finished. Absent while still running.
       */
      finishedAt?: string;

      /**
       * Version number of the function
       */
      functionVersionNum?: number;

      /**
       * The labelled outlet on the upstream node that routed execution to this call.
       * Absent for root calls, unlabelled edges, and pre-migration rows.
       */
      incomingDestinationName?: string;

      /**
       * Array of all file inputs with their S3 URLs
       */
      inputs?: Array<FunctionCall.Input>;

      /**
       * Input type for single file input (set when there's exactly one file input)
       */
      inputType?: string;

      /**
       * Presigned S3 URL for single file input (set when there's exactly one file input)
       */
      s3URL?: string;

      /**
       * ID of the event that spawned this function call (for DAG reconstruction). Nil
       * for the root function call.
       */
      sourceEventID?: string;

      /**
       * ID of the function call that spawned this function call (for DAG reconstruction)
       */
      sourceFunctionCallID?: string;

      /**
       * ID of the workflow call this function call belongs to (top-level execution
       * context)
       */
      workflowCallID?: string;

      /**
       * Name of the workflow DAG call-site node this function call is executing. Absent
       * for non-workflow calls and pre-migration rows.
       */
      workflowNodeName?: string;
    }

    export namespace FunctionCall {
      export interface Activity {
        displayName?: string;

        status?: 'pending' | 'running' | 'completed' | 'failed';
      }

      export interface Input {
        /**
         * Input type of the file
         */
        inputType?: string;

        /**
         * Item reference ID for batch inputs
         */
        itemReferenceID?: string;

        /**
         * Presigned S3 URL for the file input
         */
        s3URL?: string;
      }
    }
  }
}

export interface CallListParams extends CallsPageParams {
  callIDs?: Array<string>;

  /**
   * Filter by call type. Omit to return every call regardless of type.
   */
  callTypes?: Array<'workflow' | 'direct_function' | 'adhoc_function'>;

  /**
   * Filter by function API ID. Only matches function calls — workflow calls carry no
   * function reference of their own.
   */
  functionIDs?: Array<string>;

  /**
   * Filter by function name. Only matches function calls.
   */
  functionNames?: Array<string>;

  referenceIDs?: Array<string>;

  /**
   * Case-insensitive substring match against `callReferenceID`.
   */
  referenceIDSubstring?: string;

  sortOrder?: 'asc' | 'desc';

  /**
   * Filter by one or more statuses.
   */
  statuses?: Array<'pending' | 'running' | 'completed' | 'failed'>;

  workflowIDs?: Array<string>;

  workflowNames?: Array<string>;
}

export declare namespace Calls {
  export {
    type Call as Call,
    type CallGetResponse as CallGetResponse,
    type CallReadCapture as CallReadCapture,
    type CallRetrieveTraceResponse as CallRetrieveTraceResponse,
    type CallsCallsPage as CallsCallsPage,
    type CallListParams as CallListParams,
  };
}
