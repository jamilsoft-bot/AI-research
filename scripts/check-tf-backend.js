#!/usr/bin/env node
'use strict';

const os = require('node:os');
const { tf, initializeBackend } = require('../src/tf-runtime');

async function main() {
  const info = await initializeBackend();
  console.log('[Amelio] TensorFlow.js runtime check');
  console.log(JSON.stringify({
    node: process.version,
    platform: process.platform,
    architecture: process.arch,
    cpu_cores: os.cpus().length,
    total_memory_bytes: os.totalmem(),
    free_memory_bytes: os.freemem(),
    runtime: info.runtime_package,
    backend: info.backend,
    accelerator: info.accelerator,
    requested_backend: info.requested,
    fallback_reason: info.fallback_reason
  }, null, 2));
  console.log('[Amelio] TensorFlow.js backend is ready.');
}

main().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
