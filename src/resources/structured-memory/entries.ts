// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as StructuredMemoryAPI from './structured-memory';
import { APIPromise } from '../../core/api-promise';
import { MemoryEntriesPage, type MemoryEntriesPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { maybeMultipartFormRequestOptions } from '../../internal/uploads';
import { path } from '../../internal/utils/path';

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
 * `startingAfter` to get the next page. `limit` is 1 to 200, default 50.
 *
 * A failed request returns a body such as
 * `{"error": "memory bucket \"supplier-1042\" not found", "code": "MEMORY_BUCKET_NOT_FOUND"}`.
 * `MemoryErrorV3` lists the codes.
 */
export class Entries extends APIResource {
  /**
   * Create an entry in a bucket. The attributes must match the schema of the kind
   * version named in the body, and the kind version's file rule decides whether the
   * entry holds a file.
   *
   * Send the body as JSON, with the file base64-encoded in `file.inputContent`, or
   * as multipart form data, with the file in the `file` part. An entry is
   * write-once: no request changes it after it is saved.
   *
   * @example
   * ```ts
   * const memoryEntry =
   *   await client.structuredMemory.entries.create(
   *     'bucketKey',
   *     {
   *       attributes: {
   *         invoiceNumber: 'INV-2041',
   *         totalAmount: 1250.5,
   *       },
   *       key: 'INV-2041',
   *       kindName: 'invoice',
   *       kindVersionNum: 1,
   *     },
   *   );
   * ```
   */
  create(bucketKey: string, body: EntryCreateParams, options?: RequestOptions): APIPromise<MemoryEntry> {
    return this._client.post(
      path`/v3/structured-memory/buckets/${bucketKey}/entries`,
      maybeMultipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Get a Memory Entry
   *
   * @example
   * ```ts
   * const memoryEntry =
   *   await client.structuredMemory.entries.retrieve(
   *     'entryKey',
   *     { bucketKey: 'bucketKey', kindName: 'kindName' },
   *   );
   * ```
   */
  retrieve(entryKey: string, params: EntryRetrieveParams, options?: RequestOptions): APIPromise<MemoryEntry> {
    const { bucketKey, kindName } = params;
    return this._client.get(
      path`/v3/structured-memory/buckets/${bucketKey}/kinds/${kindName}/entries/${entryKey}`,
      options,
    );
  }

  /**
   * List Memory Entries
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const memoryEntry of client.structuredMemory.entries.list(
   *   'kindName',
   *   { bucketKey: 'bucketKey' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    kindName: string,
    params: EntryListParams,
    options?: RequestOptions,
  ): PagePromise<MemoryEntriesMemoryEntriesPage, MemoryEntry> {
    const { bucketKey, ...query } = params;
    return this._client.getAPIList(
      path`/v3/structured-memory/buckets/${bucketKey}/kinds/${kindName}/entries`,
      MemoryEntriesPage<MemoryEntry>,
      { query, ...options },
    );
  }

  /**
   * Delete an entry. Its key becomes free for a new entry of the same kind in the
   * bucket.
   *
   * @example
   * ```ts
   * await client.structuredMemory.entries.delete('entryKey', {
   *   bucketKey: 'bucketKey',
   *   kindName: 'kindName',
   * });
   * ```
   */
  delete(entryKey: string, params: EntryDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { bucketKey, kindName } = params;
    return this._client.delete(
      path`/v3/structured-memory/buckets/${bucketKey}/kinds/${kindName}/entries/${entryKey}`,
      { ...options, headers: buildHeaders([{ Accept: '*/*' }, options?.headers]) },
    );
  }
}

export type MemoryEntriesMemoryEntriesPage = MemoryEntriesPage<MemoryEntry>;

/**
 * A live memory entry. An entry is identified by its bucket, its kind, and its
 * key. Entries are write-once: no request changes a saved entry. To replace one,
 * delete it and create it again.
 */
export interface MemoryEntry {
  /**
   * Unique identifier of the entry (`ment_...`).
   */
  id: string;

  /**
   * Attributes of the entry. Object keys come back in storage order, which can
   * differ from the order they were sent.
   */
  attributes: unknown;

  /**
   * Key of the bucket that holds the entry.
   */
  bucketKey: string;

  /**
   * The date and time the entry was created.
   */
  createdAt: string;

  /**
   * Key of the entry: 1 to 256 letters, digits, underscores, hyphens, or periods,
   * other than `.` and `..`.
   */
  key: string;

  /**
   * Name of the entry's kind.
   */
  kindName: string;

  /**
   * Number of the kind version whose schema the attributes match.
   */
  kindVersionNum: number;

  /**
   * File of the entry. Omitted when the entry holds no file.
   */
  file?: StructuredMemoryAPI.MemoryEntryFile;

  /**
   * ID of the workflow call whose Write Memory function saved the entry. Omitted for
   * an entry created through the API.
   */
  producingCallID?: string;
}

export interface EntryCreateParams {
  /**
   * Attributes of the entry. They must match the kind version's `attributesSchema`,
   * or the request returns `400` with `MEMORY_ATTRIBUTES_INVALID`.
   */
  attributes: unknown;

  /**
   * Key of the entry: 1 to 256 letters, digits, underscores, hyphens, or periods,
   * other than `.` and `..`. A live entry of the same kind with the same key in the
   * bucket returns `409` with `MEMORY_IDENTITY_OCCUPIED`.
   */
  key: string;

  /**
   * Name of the entry's kind. An unknown kind returns `400` with
   * `MEMORY_KIND_NOT_FOUND`.
   */
  kindName: string;

  /**
   * Number of the kind version the attributes must match. An unknown version returns
   * `400` with `MEMORY_KIND_VERSION_NOT_FOUND`.
   */
  kindVersionNum: number;

  /**
   * File of the entry. Required when the kind version has a file rule, and refused
   * when it has none; either mistake returns `400` with `MEMORY_FILE_INVALID`.
   */
  file?: EntryCreateParams.File;
}

export namespace EntryCreateParams {
  /**
   * File of the entry. Required when the kind version has a file rule, and refused
   * when it has none; either mistake returns `400` with `MEMORY_FILE_INVALID`.
   */
  export interface File {
    /**
     * Base64-encoded file content, at most 50 MB once decoded. The bytes must be a
     * file of `inputType`. In the Bem CLI, use `@path/to/file` to embed the file
     * automatically.
     */
    inputContent: string;

    /**
     * Type of the file. The kind version's file rule must accept it. `jfif` and `jpg`
     * are accepted as `jpeg`.
     */
    inputType: StructuredMemoryAPI.MemoryEntryFileType;

    /**
     * Name of the file, used when the file is downloaded. At most 255 bytes, with no
     * control characters.
     */
    name?: string;
  }
}

export interface EntryRetrieveParams {
  /**
   * Key of the bucket.
   */
  bucketKey: string;

  /**
   * Name of the kind.
   */
  kindName: string;
}

export interface EntryListParams extends MemoryEntriesPageParams {
  /**
   * Path param: Key of the bucket.
   */
  bucketKey: string;
}

export interface EntryDeleteParams {
  /**
   * Key of the bucket.
   */
  bucketKey: string;

  /**
   * Name of the kind.
   */
  kindName: string;
}

export declare namespace Entries {
  export {
    type MemoryEntry as MemoryEntry,
    type MemoryEntriesMemoryEntriesPage as MemoryEntriesMemoryEntriesPage,
    type EntryCreateParams as EntryCreateParams,
    type EntryRetrieveParams as EntryRetrieveParams,
    type EntryListParams as EntryListParams,
    type EntryDeleteParams as EntryDeleteParams,
  };
}
