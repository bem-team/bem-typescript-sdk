// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as StructuredMemoryAPI from '../structured-memory';
import * as VersionsAPI from './versions';
import { MemoryKindVersion, VersionCreateParams, VersionRetrieveParams, Versions } from './versions';
import { APIPromise } from '../../../core/api-promise';
import { MemoryKindsPage, type MemoryKindsPageParams, PagePromise } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';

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
export class Kinds extends APIResource {
  versions: VersionsAPI.Versions = new VersionsAPI.Versions(this._client);

  /**
   * Create a kind and its version 1.
   *
   * @example
   * ```ts
   * const memoryKind =
   *   await client.structuredMemory.kinds.create({
   *     attributesSchema: {
   *       type: 'object',
   *       properties: {
   *         invoiceNumber: { type: 'string' },
   *         totalAmount: { type: 'number' },
   *       },
   *       required: ['invoiceNumber', 'totalAmount'],
   *     },
   *     name: 'invoice',
   *   });
   * ```
   */
  create(body: KindCreateParams, options?: RequestOptions): APIPromise<MemoryKind> {
    return this._client.post('/v3/structured-memory/kinds', { body, ...options });
  }

  /**
   * List Memory Kinds
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const memoryKind of client.structuredMemory.kinds.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: KindListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<MemoryKindsMemoryKindsPage, MemoryKind> {
    return this._client.getAPIList('/v3/structured-memory/kinds', MemoryKindsPage<MemoryKind>, {
      query,
      ...options,
    });
  }
}

export type MemoryKindsMemoryKindsPage = MemoryKindsPage<MemoryKind>;

/**
 * A kind is a named category of memory entry, such as `supplier-profile` or
 * `invoice`. Each kind has numbered versions; a version fixes the attributes
 * schema and the file rule of the entries saved under it. Kind names are unique in
 * an environment.
 */
export interface MemoryKind {
  /**
   * Unique identifier of the kind (`mknd_...`).
   */
  id: string;

  /**
   * The date and time the kind was created.
   */
  createdAt: string;

  /**
   * Number of the newest version of the kind. Version numbers start at 1.
   */
  latestVersionNum: number;

  /**
   * Name of the kind: 1 to 128 letters, digits, underscores, or hyphens. Unique in
   * the environment.
   */
  name: string;

  /**
   * The date and time the kind was last updated.
   */
  updatedAt: string;
}

/**
 * The file rule of a kind version. When a version has a file rule, every entry of
 * that version holds exactly one file, of a type that `inputTypes` lists. A rule
 * with no `inputTypes`, an empty `inputTypes`, or any other member returns `400`
 * with `MEMORY_REQUEST_INVALID`.
 */
export interface MemoryKindFileRule {
  /**
   * Entry file types that this version accepts: one or more. `jfif` and `jpg` are
   * accepted as `jpeg`.
   */
  inputTypes: Array<StructuredMemoryAPI.MemoryEntryFileType>;
}

export interface KindCreateParams {
  /**
   * JSON Schema that the `attributes` of every entry of version 1 must match. The
   * root must be an object, and the schema follows the same rules as an Extract
   * function's `outputSchema`. A schema that breaks these rules returns `400` with
   * `MEMORY_REQUEST_INVALID`, and `error` names `attributesSchema`.
   *
   * Responses return the schema's object keys in storage order, which can differ
   * from the order you sent.
   */
  attributesSchema: unknown;

  /**
   * Name of the kind: 1 to 128 letters, digits, underscores, or hyphens. A kind with
   * the same name returns `409` with `MEMORY_KIND_NAME_TAKEN`.
   */
  name: string;

  /**
   * File rule of version 1. Omit it when entries of this version hold no file. Set
   * it, with the accepted types in `inputTypes`, when every entry of this version
   * must hold one file.
   */
  file?: MemoryKindFileRule;
}

export interface KindListParams extends MemoryKindsPageParams {}

Kinds.Versions = Versions;

export declare namespace Kinds {
  export {
    type MemoryKind as MemoryKind,
    type MemoryKindFileRule as MemoryKindFileRule,
    type MemoryKindsMemoryKindsPage as MemoryKindsMemoryKindsPage,
    type KindCreateParams as KindCreateParams,
    type KindListParams as KindListParams,
  };

  export {
    Versions as Versions,
    type MemoryKindVersion as MemoryKindVersion,
    type VersionCreateParams as VersionCreateParams,
    type VersionRetrieveParams as VersionRetrieveParams,
  };
}
