// Same test bodies run in Vitest (globals enabled) or Node's built-in runner.
export const test=globalThis.test ?? (await import('node:test')).test;
