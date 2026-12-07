// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { MemoryBucketsPage, type MemoryBucketsPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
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
 * `startingAfter` to get the next page, or the first as `endingBefore` to get
 * the previous page. `limit` is 1 to 100, default 50.
 *
 * A failed request returns a body such as
 * `{"error": "memory bucket \"supplier-1042\" not found", "code": "MEMORY_BUCKET_NOT_FOUND"}`.
 * `MemoryErrorV3` lists the codes.
 */
export class Buckets extends APIResource {
  /**
   * Create a Memory Bucket
   *
   * @example
   * ```ts
   * const memoryBucket =
   *   await client.structuredMemory.buckets.create({
   *     key: 'supplier-1042',
   *     displayName: 'Supplier 1042',
   *   });
   * ```
   */
  create(body: BucketCreateParams, options?: RequestOptions): APIPromise<MemoryBucket> {
    return this._client.post('/v3/structured-memory/buckets', { body, ...options });
  }

  /**
   * Get a Memory Bucket
   *
   * @example
   * ```ts
   * const memoryBucket =
   *   await client.structuredMemory.buckets.retrieve(
   *     'bucketKey',
   *   );
   * ```
   */
  retrieve(bucketKey: string, options?: RequestOptions): APIPromise<MemoryBucket> {
    return this._client.get(path`/v3/structured-memory/buckets/${bucketKey}`, options);
  }

  /**
   * List Memory Buckets
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const memoryBucket of client.structuredMemory.buckets.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: BucketListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<MemoryBucketsMemoryBucketsPage, MemoryBucket> {
    return this._client.getAPIList('/v3/structured-memory/buckets', MemoryBucketsPage<MemoryBucket>, {
      query,
      ...options,
    });
  }

  /**
   * Delete a bucket and every live entry in it. The bucket key becomes free for a
   * new bucket.
   *
   * @example
   * ```ts
   * await client.structuredMemory.buckets.delete('bucketKey');
   * ```
   */
  delete(bucketKey: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v3/structured-memory/buckets/${bucketKey}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type MemoryBucketsMemoryBucketsPage = MemoryBucketsPage<MemoryBucket>;

/**
 * A bucket holds memory entries under a key you choose, for example one bucket per
 * supplier or per claim. Bucket keys are unique among the live buckets of an
 * environment.
 */
export interface MemoryBucket {
  /**
   * Unique identifier of the bucket (`mbkt_...`).
   */
  id: string;

  /**
   * The date and time the bucket was created.
   */
  createdAt: string;

  /**
   * Key of the bucket: 1 to 128 letters, digits, underscores, or hyphens. Unique
   * among the live buckets of the environment.
   */
  key: string;

  /**
   * The date and time the bucket was last updated.
   */
  updatedAt: string;

  /**
   * Human-readable name of the bucket. Omitted when the bucket has none.
   */
  displayName?: string;
}

export interface BucketCreateParams {
  /**
   * Key of the bucket: 1 to 128 letters, digits, underscores, or hyphens. A live
   * bucket with the same key returns `409` with `MEMORY_BUCKET_KEY_TAKEN`.
   */
  key: string;

  /**
   * Optional human-readable name of the bucket.
   */
  displayName?: string;
}

export interface BucketListParams extends MemoryBucketsPageParams {}

export declare namespace Buckets {
  export {
    type MemoryBucket as MemoryBucket,
    type MemoryBucketsMemoryBucketsPage as MemoryBucketsMemoryBucketsPage,
    type BucketCreateParams as BucketCreateParams,
    type BucketListParams as BucketListParams,
  };
}
