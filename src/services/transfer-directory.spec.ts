import { mkdtempSync, readdirSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join, sep } from 'path';
import { aTransferPool } from '../allowlist/state-types/allowlist-state.test.fixture';
import { defaultLogFactory } from '../logging/logging-emitter';
import { JsonFilesTransfersStorage } from './json-files-transfers-storage';

it.each([sep, ''])('saves inside the folder, path ending "%s"', async (end) => {
  const root = mkdtempSync(join(tmpdir(), 'transfers-'));
  try {
    const store = new JsonFilesTransfersStorage(
      { rootFolder: join(root, 'cache') + end },
      defaultLogFactory,
    );
    const { contract, transfers } = aTransferPool();
    await store.saveContractTransfers(contract, transfers);
    expect(readdirSync(root)).toEqual(['cache']);
  } finally {
    rmSync(root, { recursive: true });
  }
});
