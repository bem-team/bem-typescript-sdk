// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as BucketsAPI from './buckets';
import {
  BucketCreateParams,
  BucketListParams,
  Buckets,
  MemoryBucket,
  MemoryBucketsMemoryBucketsPage,
} from './buckets';
import * as EntriesAPI from './entries';
import {
  Entries,
  EntryCreateParams,
  EntryDeleteParams,
  EntryListParams,
  EntryRetrieveParams,
  MemoryEntriesMemoryEntriesPage,
  MemoryEntry,
} from './entries';
import * as KindsAPI from './kinds/kinds';
import {
  KindCreateParams,
  KindListParams,
  Kinds,
  MemoryKind,
  MemoryKindFileRule,
  MemoryKindsMemoryKindsPage,
} from './kinds/kinds';

export class StructuredMemory extends APIResource {
  buckets: BucketsAPI.Buckets = new BucketsAPI.Buckets(this._client);
  kinds: KindsAPI.Kinds = new KindsAPI.Kinds(this._client);
  entries: EntriesAPI.Entries = new EntriesAPI.Entries(this._client);
}

/**
 * The file of a memory entry, as responses return it.
 */
export interface MemoryEntryFile {
  /**
   * Type of the file.
   */
  inputType: MemoryEntryFileType;

  /**
   * Short-lived link that downloads the file. Each response signs a new link.
   * Omitted when bem could not sign a link; request the entry again to get one.
   */
  downloadURL?: string;

  /**
   * Name of the file as it was uploaded. Omitted when the upload had no name.
   */
  name?: string;
}

/**
 * Type of an entry file. bem can add types to this list.
 */
export type MemoryEntryFileType = 'pdf' | 'png' | 'jpeg' | 'heic' | 'heif' | 'webp';

/**
 * A memory entry as it was when it was read or saved. A Read Capture and a
 * `write_memory` event carry entries in this shape.
 */
export interface MemoryEntrySnapshot {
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
  file?: MemoryEntryFile;

  /**
   * ID of the workflow call whose Write Memory function saved the entry. Omitted for
   * an entry created through the API.
   */
  producingCallID?: string;
}

StructuredMemory.Buckets = Buckets;
StructuredMemory.Kinds = Kinds;
StructuredMemory.Entries = Entries;

export declare namespace StructuredMemory {
  export {
    type MemoryEntryFile as MemoryEntryFile,
    type MemoryEntryFileType as MemoryEntryFileType,
    type MemoryEntrySnapshot as MemoryEntrySnapshot,
  };

  export {
    Buckets as Buckets,
    type MemoryBucket as MemoryBucket,
    type MemoryBucketsMemoryBucketsPage as MemoryBucketsMemoryBucketsPage,
    type BucketCreateParams as BucketCreateParams,
    type BucketListParams as BucketListParams,
  };

  export {
    Kinds as Kinds,
    type MemoryKind as MemoryKind,
    type MemoryKindFileRule as MemoryKindFileRule,
    type MemoryKindsMemoryKindsPage as MemoryKindsMemoryKindsPage,
    type KindCreateParams as KindCreateParams,
    type KindListParams as KindListParams,
  };

  export {
    Entries as Entries,
    type MemoryEntry as MemoryEntry,
    type MemoryEntriesMemoryEntriesPage as MemoryEntriesMemoryEntriesPage,
    type EntryCreateParams as EntryCreateParams,
    type EntryRetrieveParams as EntryRetrieveParams,
    type EntryListParams as EntryListParams,
    type EntryDeleteParams as EntryDeleteParams,
  };
}
