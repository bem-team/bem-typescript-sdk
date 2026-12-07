// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Bem from 'bem-ai-sdk';

const client = new Bem({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource entries', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.structuredMemory.entries.create('bucketKey', {
      attributes: { invoiceNumber: 'INV-2041', totalAmount: 1250.5 },
      key: 'INV-2041',
      kindName: 'invoice',
      kindVersionNum: 1,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.structuredMemory.entries.create('bucketKey', {
      attributes: { invoiceNumber: 'INV-2041', totalAmount: 1250.5 },
      key: 'INV-2041',
      kindName: 'invoice',
      kindVersionNum: 1,
      file: {
        inputContent: 'inputContent',
        inputType: 'pdf',
        name: 'name',
      },
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.structuredMemory.entries.retrieve('entryKey', {
      bucketKey: 'bucketKey',
      kindName: 'kindName',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: required and optional params', async () => {
    const response = await client.structuredMemory.entries.retrieve('entryKey', {
      bucketKey: 'bucketKey',
      kindName: 'kindName',
    });
  });

  // Mock server tests are disabled
  test.skip('list: only required params', async () => {
    const responsePromise = client.structuredMemory.entries.list('kindName', { bucketKey: 'bucketKey' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: required and optional params', async () => {
    const response = await client.structuredMemory.entries.list('kindName', {
      bucketKey: 'bucketKey',
      endingBefore: 'endingBefore',
      limit: 0,
      startingAfter: 'startingAfter',
    });
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.structuredMemory.entries.delete('entryKey', {
      bucketKey: 'bucketKey',
      kindName: 'kindName',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: required and optional params', async () => {
    const response = await client.structuredMemory.entries.delete('entryKey', {
      bucketKey: 'bucketKey',
      kindName: 'kindName',
    });
  });
});
