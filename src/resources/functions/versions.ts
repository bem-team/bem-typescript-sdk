// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as FunctionsAPI from './functions';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Functions are the core building blocks of data transformation in Bem. Each function type serves a specific purpose:
 *
 * - **Extract**: Extract structured JSON data from unstructured documents (PDFs, emails, images, spreadsheets), with optional layout-aware bounding-box extraction
 * - **Route**: Direct data to different processing paths based on conditions
 * - **Split**: Break multi-page documents into individual pages for parallel processing
 * - **Join**: Combine outputs from multiple function calls into a single result
 * - **Parse**: Render documents into a navigable structure of page-aware sections, named entities, and relationships — designed to be walked by an LLM agent via the [File System API](/api/v3/file-system) (`POST /v3/fs`). Two toggles, both `true` by default: `extractEntities` controls per-document entity and relationship extraction; `linkAcrossDocuments` merges entities into one canonical record per real-world thing across the environment, populating cross-document memory.
 * - **Payload Shaping**: Transform and restructure data using JMESPath expressions
 * - **Enrich**: Enhance data with semantic search against collections
 * - **Send**: Deliver workflow outputs to downstream destinations
 *
 * Use these endpoints to create, update, list, and manage your functions.
 */
export class Versions extends APIResource {
  /**
   * **Retrieve a specific historical version of a function.**
   *
   * Versions are immutable. Use this endpoint to inspect what a function looked like
   * at the moment a particular call was made — every event and transformation
   * records the function version it ran against.
   *
   * @example
   * ```ts
   * const version = await client.functions.versions.retrieve(
   *   0,
   *   { functionName: 'functionName' },
   * );
   * ```
   */
  retrieve(
    versionNum: number,
    params: VersionRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<VersionRetrieveResponse> {
    const { functionName, ...query } = params;
    return this._client.get(path`/v3/functions/${functionName}/versions/${versionNum}`, {
      query,
      ...options,
    });
  }

  /**
   * **List every version of a function.**
   *
   * Returns the full version history, newest-first. Each row captures the
   * configuration the function had between updates. Useful for audits ("when did
   * this schema change?") and for diffing two versions before promoting an update to
   * production.
   *
   * @example
   * ```ts
   * const listFunctionVersionsResponse =
   *   await client.functions.versions.list('functionName');
   * ```
   */
  list(
    functionName: string,
    query: VersionListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ListFunctionVersionsResponse> {
    return this._client.get(path`/v3/functions/${functionName}/versions`, { query, ...options });
  }
}

/**
 * V3 read-side union for function versions. Same shape as the shared
 * `FunctionVersion` union but with `classify` in place of `route`.
 */
export type FunctionVersion =
  | FunctionVersion.TransformFunctionVersion
  | FunctionVersion.ExtractFunctionVersion
  | FunctionVersion.AnalyzeFunctionVersion
  | FunctionVersion.ClassifyFunctionVersion
  | FunctionVersion.SendFunctionVersion
  | FunctionVersion.SplitFunctionVersion
  | FunctionVersion.JoinFunctionVersion
  | FunctionVersion.EnrichFunctionVersion
  | FunctionVersion.PayloadShapingFunctionVersion
  | FunctionVersion.ParseFunctionVersion
  | FunctionVersion.RenderFunctionVersion
  | FunctionVersion.EvaluationFunctionVersion
  | FunctionVersion.ReadMemoryFunctionVersion
  | FunctionVersion.WriteMemoryFunctionVersion;

export namespace FunctionVersion {
  export interface TransformFunctionVersion {
    /**
     * Email address automatically created by bem. You can forward emails with or
     * without attachments, to be transformed.
     */
    emailAddress: string;

    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    /**
     * Desired output structure defined in standard JSON Schema convention.
     */
    outputSchema: unknown;

    /**
     * Name of output schema object.
     */
    outputSchemaName: string;

    /**
     * Whether tabular chunking is enabled on the pipeline. This processes tables in
     * CSV/Excel in row batches, rather than all rows at once.
     */
    tabularChunkingEnabled: boolean;

    type: 'transform';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  export interface ExtractFunctionVersion {
    /**
     * Whether bounding box extraction is enabled. Applies to vision input types (pdf,
     * png, jpeg, heic, heif, webp) that dispatch through the analyze path. When true,
     * the function returns the document regions (page, coordinates) from which each
     * field was extracted.
     */
    enableBoundingBoxes: boolean;

    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    /**
     * Desired output structure defined in standard JSON Schema convention.
     */
    outputSchema: unknown;

    /**
     * Name of output schema object.
     */
    outputSchemaName: string;

    /**
     * Whether super extract is enabled. When true, a PDF of five or more pages is
     * extracted in page chunks, and each chunk runs with context read from the whole
     * document. A PDF too short to split, an output schema with no top-level array
     * field, any other file type, and a function with `enableBoundingBoxes` set all
     * extract on the standard path instead.
     */
    superExtract: boolean;

    /**
     * Whether tabular chunking is enabled. When true, tables in CSV/Excel files are
     * processed in row batches rather than all at once.
     */
    tabularChunkingEnabled: boolean;

    type: 'extract';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  export interface AnalyzeFunctionVersion {
    /**
     * Whether bounding box extraction is enabled. Only applicable to analyze and
     * extract functions. When true, the function returns the document regions (page,
     * coordinates) from which each field was extracted.
     */
    enableBoundingBoxes: boolean;

    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    /**
     * Desired output structure defined in standard JSON Schema convention.
     */
    outputSchema: unknown;

    /**
     * Name of output schema object.
     */
    outputSchemaName: string;

    type: 'analyze';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  export interface ClassifyFunctionVersion {
    /**
     * List of classifications a classify function can produce. Shares the underlying
     * route list shape.
     */
    classifications: Array<FunctionsAPI.ClassificationListItem>;

    /**
     * Description of classifier. Can be used to provide additional context on
     * classifier's purpose and expected inputs.
     */
    description: string;

    /**
     * Email address automatically created by bem. You can forward emails with or
     * without attachments, to be classified.
     */
    emailAddress: string;

    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    type: 'classify';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * When true, image and PDF inputs are sent directly to the model for routing
     * instead of being OCR'd to text first. Defaults to true for new classify
     * functions and false for the legacy route type.
     */
    nativeVisualInput?: boolean;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  export interface SendFunctionVersion {
    /**
     * Destination type for a Send function.
     */
    destinationType: FunctionsAPI.SendDestinationType;

    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    type: 'send';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    googleDriveFolderId?: string;

    s3Bucket?: string;

    s3Prefix?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;

    /**
     * Whether webhook deliveries are signed with an HMAC-SHA256 `bem-signature`
     * header.
     */
    webhookSigningEnabled?: boolean;

    webhookUrl?: string;
  }

  export interface SplitFunctionVersion {
    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    splitType: 'print_page' | 'semantic_page';

    type: 'split';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    printPageSplitConfig?: SplitFunctionVersion.PrintPageSplitConfig;

    semanticPageSplitConfig?: SplitFunctionVersion.SemanticPageSplitConfig;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  export namespace SplitFunctionVersion {
    export interface PrintPageSplitConfig {
      nextFunctionID?: string;
    }

    export interface SemanticPageSplitConfig {
      itemClasses?: Array<FunctionsAPI.SplitFunctionSemanticPageItemClass>;
    }
  }

  export interface JoinFunctionVersion {
    /**
     * Description of join function.
     */
    description: string;

    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    /**
     * The type of join to perform.
     */
    joinType: 'standard';

    /**
     * Desired output structure defined in standard JSON Schema convention.
     */
    outputSchema: unknown;

    /**
     * Name of output schema object.
     */
    outputSchemaName: string;

    type: 'join';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  export interface EnrichFunctionVersion {
    /**
     * Configuration for an enrich function.
     *
     * **How Enrich Functions Work:**
     *
     * Enrich functions augment JSON input with data from external sources. They take
     * JSON input (typically from a previous function), extract specified fields, fetch
     * or search for matching data, and inject the results back into the JSON.
     *
     * **Data Sources:**
     *
     * - **Collections** (`source: "collection"`): Vector/keyword search against a BEM
     *   collection. Best for semantic matching against pre-indexed documents.
     * - **Endpoints** (`source: "endpoint"`): HTTP call to any user-provided REST API.
     *   Best for looking up live data from CRMs, ERPs, or other external systems.
     *   Optionally uses LLM agent reasoning to rank candidates returned by the
     *   endpoint.
     *
     * **Input Requirements:**
     *
     * - Must receive JSON input (typically from a previous function's output)
     *
     * **Example Use Cases:**
     *
     * - Match product descriptions to SKU codes from a product catalog collection
     * - Enrich customer data with account details from a CRM endpoint
     * - Use LLM agent reasoning to fuzzy-match line item descriptions to catalog
     *   products
     *
     * **Configuration:**
     *
     * - Define named endpoints (for endpoint-source steps)
     * - Define one or more enrichment steps; steps are executed sequentially
     */
    config: FunctionsAPI.EnrichConfig;

    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    type: 'enrich';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  /**
   * A version of a payload shaping function that transforms and customizes input
   * payloads using JMESPath expressions. Payload shaping allows you to extract
   * specific data, perform calculations, and reshape complex input structures into
   * simplified, standardized output formats tailored to your downstream systems or
   * business requirements.
   */
  export interface PayloadShapingFunctionVersion {
    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    /**
     * JMESPath expression that defines how to transform and customize the input
     * payload structure. Payload shaping allows you to extract, reshape, and
     * reorganize data from complex input payloads into a simplified, standardized
     * output format. Use JMESPath syntax to select specific fields, perform
     * calculations, and create new data structures tailored to your needs.
     */
    shapingSchema: string;

    type: 'payload_shaping';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  export interface ParseFunctionVersion {
    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    type: 'parse';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Cross-cutting toggles for Parse functions. Mirrors the `extraConfig` surface on
     * Extract / Join — separated from `parseConfig` so the per-call Parse output shape
     * stays distinct from operator-level execution flags.
     */
    extraConfig?: FunctionsAPI.ParseExtraFunctionConfig;

    /**
     * Per-version configuration for a Parse function.
     *
     * Parse renders document pages (PDF, image) via vision LLM and emits structured
     * JSON. The two toggles below independently control entity extraction (a per-call
     * output concern) and cross-document memory linking (an environment-wide concern).
     */
    parseConfig?: FunctionsAPI.ParseConfig;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  export interface RenderFunctionVersion {
    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    type: 'render';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Per-version configuration for a Render function.
     *
     * Render emits a `.docx` from schema-typed JSON by composing the JSON into a
     * `.docx` template. The template document is stored server-side; this response
     * exposes only the contract derived from it. Schema validation runs internally in
     * the ML service against the bundled core schema; no customer-supplied schema
     * rides this surface.
     */
    renderConfig?: FunctionsAPI.RenderConfig;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  /**
   * A version of an evaluation function that grades another function's output
   * against schema-defined ground truth signals.
   */
  export interface EvaluationFunctionVersion {
    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    type: 'evaluation';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  /**
   * A version of a Read Memory function.
   */
  export interface ReadMemoryFunctionVersion {
    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    type: 'read_memory';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;
  }

  /**
   * A version of a Write Memory function.
   */
  export interface WriteMemoryFunctionVersion {
    /**
     * Unique identifier of function.
     */
    functionID: string;

    /**
     * Name of function. Must be UNIQUE on a per-environment basis.
     */
    functionName: string;

    type: 'write_memory';

    /**
     * Version number of function.
     */
    versionNum: number;

    /**
     * Audit trail information for the function version.
     */
    audit?: FunctionsAPI.FunctionAudit;

    /**
     * The date and time the function version was created.
     */
    createdAt?: string;

    /**
     * Display name of function. Human-readable name to help you identify the function.
     */
    displayName?: string;

    /**
     * Array of tags to categorize and organize functions.
     */
    tags?: Array<string>;

    /**
     * List of workflows that use this function.
     */
    usedInWorkflows?: Array<FunctionsAPI.WorkflowUsageInfo>;

    /**
     * The kind and kind version this function version saves entries under. Omitted
     * when bem cannot resolve the stored kind version.
     */
    writeMemoryConfig?: FunctionsAPI.WriteMemoryConfig;
  }
}

export interface ListFunctionVersionsResponse {
  /**
   * The total number of results available.
   */
  totalCount?: number;

  versions?: Array<FunctionVersion>;
}

/**
 * Single-function-version response wrapper used by V3 endpoints.
 */
export interface VersionRetrieveResponse {
  /**
   * V3 read-side union for function versions. Same shape as the shared
   * `FunctionVersion` union but with `classify` in place of `route`.
   */
  function: FunctionVersion;
}

export interface VersionRetrieveParams {
  /**
   * Path param
   */
  functionName: string;

  /**
   * Query param: Populate the version's `extraConfig` block. Omitted or `false` by
   * default, in which case `extraConfig` is absent from the response.
   */
  includeExtraSettings?: boolean;
}

export interface VersionListParams {
  endingBefore?: number;

  limit?: number;

  sortOrder?: 'asc' | 'desc';

  startingAfter?: number;
}

export declare namespace Versions {
  export {
    type FunctionVersion as FunctionVersion,
    type ListFunctionVersionsResponse as ListFunctionVersionsResponse,
    type VersionRetrieveResponse as VersionRetrieveResponse,
    type VersionRetrieveParams as VersionRetrieveParams,
    type VersionListParams as VersionListParams,
  };
}
