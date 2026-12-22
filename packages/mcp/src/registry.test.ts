import { expect, it } from 'vitest';

import pkg from '../package.json' with { type: 'json' };
import server from '../server.json' with { type: 'json' };

it('describes this version of the package to the MCP registry', () => {
  // The release bumps both files: the registry refuses a version that is not on npm.
  expect(server.version).toBe(pkg.version);
  expect(server.packages).toEqual([
    {
      registryType: 'npm',
      identifier: pkg.name,
      version: pkg.version,
      transport: { type: 'stdio' },
    },
  ]);
  // How the registry checks that the npm package is ours; the name's case counts.
  expect(pkg.mcpName).toBe(server.name);
  expect(server.name).toMatch(/^io\.github\.QRevermore\//);
  expect(server.description.length).toBeLessThanOrEqual(100);
});
