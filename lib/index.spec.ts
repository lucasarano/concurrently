import { PassThrough } from 'node:stream';

import treeKill from 'tree-kill';
import { expect, it, vi } from 'vitest';

import { concurrently } from './index.js';

it('kills commands with the kill function from the options', async () => {
    const kill = vi.fn(treeKill);
    const { commands, result } = concurrently(['node -e "setInterval(() => {}, 1000)"', 'exit 0'], {
        kill,
        killOthersOn: ['success'],
        outputStream: new PassThrough(),
    });

    await expect(result).rejects.toBeDefined();
    expect(kill).toHaveBeenCalledWith(commands[0].pid, undefined);
});
