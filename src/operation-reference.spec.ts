import { execFileSync } from 'child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'fs';
import { tmpdir } from 'os';
import { join, resolve } from 'path';
import { AllowlistOperationCode } from './allowlist/allowlist-operation-code';

// Run the generator in a temporary folder, so the checked-in file isn't touched.
function generate() {
  const cwd = mkdtempSync(join(tmpdir(), 'operation-docs-'));
  try {
    symlinkSync(resolve('src'), join(cwd, 'src'), 'junction');
    mkdirSync(join(cwd, 'docs'));
    execFileSync(process.execPath, [resolve('doc-generator.js')], { cwd });
    return readFileSync(join(cwd, 'docs/allowlist-operations.md'), 'utf8');
  } finally {
    rmSync(cwd, { recursive: true });
  }
}

const files = {
  'checked-in file': readFileSync('docs/allowlist-operations.md', 'utf8'),
  'generator output': generate(),
};

describe.each(Object.keys(files))('%s', (name) => {
  const lines = files[name].split(/\r?\n/);
  it('documents CREATE_ALLOWLIST', () => {
    expect(lines).toContain('###### CREATE_ALLOWLIST');
  });
  it('documents every operation code', () => {
    expect(
      Object.values(AllowlistOperationCode).filter(
        (code) => !lines.includes(`###### ${code}`),
      ),
    ).toEqual([]);
  });
  it('has no undefined placeholders', () => {
    expect(lines.filter((line) => line.includes('(undefined)'))).toEqual([]);
  });
  it('marks weightType optional', () => {
    expect(lines.find((line) => line.includes('**weightType'))).toMatch(
      /optional/i,
    );
  });
});
