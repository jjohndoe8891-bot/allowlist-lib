import { readFileSync } from 'fs';
import { MEMES_CONTRACT } from '../../app-types';
import { defaultLogFactory } from '../../logging/logging-emitter';
import { CreateTokenPoolOperation } from './create-token-pool/create-token-pool-operation';

const section = readFileSync('README.md', 'utf8')
  .split('##### CREATE_TOKEN_POOL Operation')[1]
  .split('\n##### ')[0];
const listed = [...section.matchAll(/^- \*\*(\w+) \(([^)]+)\)/gm)]
  .filter((match) => !match[2].includes('Optional'))
  .map((match) => match[1]);
const values = {
  id: 'p',
  name: 'pool',
  description: 'pool',
  contract: MEMES_CONTRACT,
  blockNo: 18000000,
  consolidateWallets: true,
  consolidateBlockNo: 18000000,
};
// validate() uses no services, so none are passed in.
const validate = (keys: string[]) =>
  new (CreateTokenPoolOperation as any)(defaultLogFactory).validate(
    Object.fromEntries(keys.map((key) => [key, values[key]])),
  );

it('accepts the typed keys', () => {
  expect(validate(['id', 'contract', 'blockNo', 'consolidateBlockNo'])).toBe(
    true,
  );
});

it('accepts the required keys listed in the README', () => {
  expect(validate(listed)).toBe(true);
});
