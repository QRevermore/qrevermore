import { setImmediate } from 'node:timers/promises';

import { afterEach } from 'vitest';

/**
 * The pixels resvg renders live outside the JavaScript heap and are freed only when the event loop
 * turns, which tests without I/O never let happen: hundreds of round trips then fill the memory
 * until CI's runner is shut down.
 */
afterEach(() => setImmediate());
