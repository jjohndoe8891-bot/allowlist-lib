import { readFileSync } from 'node:fs';

it.each([
  ['src/allowlist/allowlist-operation-code.ts', 'AllowlistOperationCode'],
  ['src/allowlist/allowlist-creator.ts', 'AllowlistCreator'],
  ['src/allowlist/operation-removers/operation-remover.ts', 'MODIFIERS'],
  [
    'src/utils/allowlist-operation-code.utils.ts',
    'ALLOWLIST_OPERATION_CODE_TO_TYPE',
  ],
  [
    'src/utils/allowlist-operation-code.utils.ts',
    'ALLOWLIST_CODE_DESCRIPTIONS',
  ],
])('covers %s registration of %s in the operation guide', (file, name) => {
  expect(readFileSync(file, 'utf8')).toContain(name);
  expect(readFileSync('add-operation.md', 'utf8').includes(name)).toBe(true);
});
