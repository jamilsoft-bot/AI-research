'use strict';

const requestedBackend = (process.env.AMELIO_TF_BACKEND || 'auto').toLowerCase();
if (!['auto', 'cpu', 'gpu'].includes(requestedBackend)) {
  throw new Error('AMELIO_TF_BACKEND must be auto, cpu, or gpu.');
}

let tf;
let runtimePackage = '@tensorflow/tfjs';
let accelerator = 'cpu';
let gpuLoadError = null;

if (requestedBackend !== 'cpu') {
  try {
    // Native GPU backend: Linux with a compatible NVIDIA CUDA runtime.
    tf = require('@tensorflow/tfjs-node-gpu');
    runtimePackage = '@tensorflow/tfjs-node-gpu';
    accelerator = 'nvidia-cuda';
  } catch (error) {
    gpuLoadError = error;
    if (requestedBackend === 'gpu') {
      throw new Error(
        'GPU backend was requested, but @tensorflow/tfjs-node-gpu could not load. ' +
        'Use a Linux runtime with compatible NVIDIA CUDA/cuDNN libraries and run npm run install:gpu. ' +
        'Original error: ' + error.message
      );
    }
  }
}

if (!tf) tf = require('@tensorflow/tfjs');

async function initializeBackend() {
  if (accelerator === 'nvidia-cuda') {
    try {
      const selected = await tf.setBackend('tensorflow');
      if (!selected) throw new Error('TensorFlow native backend is not registered.');
      await tf.ready();
      return {
        requested: requestedBackend,
        backend: tf.getBackend(),
        runtime_package: runtimePackage,
        accelerator,
        fallback_reason: null
      };
    } catch (error) {
      if (requestedBackend === 'gpu') throw error;
      gpuLoadError = error;
      // Loading the portable package ensures its CPU backend is registered even if
      // the native GPU package loaded but CUDA initialization later failed.
      tf = require('@tensorflow/tfjs');
      accelerator = 'cpu';
      runtimePackage = '@tensorflow/tfjs';
    }
  }

  const selected = await tf.setBackend('cpu');
  if (!selected) throw new Error('TensorFlow.js CPU backend could not be selected.');
  await tf.ready();
  return {
    requested: requestedBackend,
    backend: tf.getBackend(),
    runtime_package: runtimePackage,
    accelerator: 'cpu',
    fallback_reason: gpuLoadError ? gpuLoadError.message : null
  };
}

module.exports = { tf, initializeBackend };
