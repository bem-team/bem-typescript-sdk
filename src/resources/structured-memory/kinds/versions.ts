// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as KindsAPI from './kinds';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Structured Memory stores typed records, called entries, that a workflow can read
 * as context and write as results.
 *
 * - A **bucket** groups entries under a key you choose, such as one bucket per
 *   supplier (`supplier-1042`).
 * - A **kind** names a category of entry, such as `supplier-profile` or `invoice`.
 *   Each kind has numbered versions. A version fixes the JSON Schema that entry
 *   `attributes` must match, and its file rule says whether each entry holds one
 *   file (a PDF or an image).
 * - An **entry** is identified by its bucket, its kind, and its key (`INV-2041`).
 *   Entries are write-once: to replace one, delete it and create it again.
 *
 * A workflow uses memory through two function types. A `read_memory` node sends
 * the entries a call selects to an Extract as context. A `write_memory` node saves
 * the Extract output as a new entry and produces a `write_memory` event. A call
 * names what it reads and where it writes in its `memory` input, with Memory URIs
 * such as `bem://memory/buckets/supplier-1042?kind=invoice`.
 *
 * Lists page by key: pass the last `key` (or `name` for kinds) of a page as
 * `startingAfter` to get the next page, or the first as `endingBefore` to get
 * the previous page. `limit` is 1 to 100, default 50.
 *
 * A failed request returns a body such as
 * `{"error": "memory bucket \"supplier-1042\" not found", "code": "MEMORY_BUCKET_NOT_FOUND"}`.
 * `MemoryErrorV3` lists the codes.
 */
export class Versions extends APIResource {
  /**
   * Create the next version of a kind. The new version's number is the kind's
   * `latestVersionNum` plus one. Existing entries keep the version they were saved
   * under.
   *
   * @example
   * ```ts
   * const memoryKindVersion =
   *   await client.structuredMemory.kinds.versions.create(
   *     'kindName',
   *     { attributesSchema: {} },
   *   );
   * ```
   */
  create(
    kindName: string,
    body: VersionCreateParams,
    options?: RequestOptions,
  ): APIPromise<MemoryKindVersion> {
    return this._client.post(path`/v3/structured-memory/kinds/${kindName}/versions`, { body, ...options });
  }

  /**
   * Get a Memory Kind Version
   *
   * @example
   * ```ts
   * const memoryKindVersion =
   *   await client.structuredMemory.kinds.versions.retrieve(0, {
   *     kindName: 'kindName',
   *   });
   * ```
   */
  retrieve(
    versionNum: number,
    params: VersionRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<MemoryKindVersion> {
    const { kindName } = params;
    return this._client.get(path`/v3/structured-memory/kinds/${kindName}/versions/${versionNum}`, options);
  }
}

/**
 * One version of a kind. A version never changes after it is created: to change a
 * kind's schema or file rule, create a new version.
 */
export interface MemoryKindVersion {
  /**
   * Unique identifier of the kind version (`mkndv_...`).
   */
  id: string;

  /**
   * JSON Schema that the `attributes` of every entry of this version match. Object
   * keys come back in storage order, which can differ from the order they were sent.
   */
  attributesSchema: unknown;

  /**
   * The date and time the version was created.
   */
  createdAt: string;

  /**
   * Name of the kind this version belongs to.
   */
  kindName: string;

  /**
   * Number of this version within its kind. Starts at 1.
   */
  versionNum: number;

  /**
   * File rule of this version. Omitted when entries of this version hold no file.
   */
  file?: KindsAPI.MemoryKindFileRule;
}

export interface VersionCreateParams {
  /**
   * JSON Schema that the `attributes` of every entry of the new version must match.
   * The root must be an object, and the schema follows the same rules as an Extract
   * function's `outputSchema`. A schema that breaks these rules returns `400` with
   * `MEMORY_REQUEST_INVALID`, and `error` names `attributesSchema`.
   */
  attributesSchema: unknown;

  /**
   * File rule of the new version. Omit it when entries of this version hold no file.
   * Set it, with the accepted types in `inputTypes`, when every entry of this
   * version must hold one file.
   */
  file?: KindsAPI.MemoryKindFileRule;
}

export interface VersionRetrieveParams {
  /**
   * Name of the kind.
   */
  kindName: string;
}

export declare namespace Versions {
  export {
    type MemoryKindVersion as MemoryKindVersion,
    type VersionCreateParams as VersionCreateParams,
    type VersionRetrieveParams as VersionRetrieveParams,
  };
}
