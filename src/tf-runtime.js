'use strict';

const { spawnSync } = require('node:child_process');

const requestedBackend = (process.env.AMELIO_TF_BACKEND || 'auto').toLowerCase();
if (!['auto', 'cpu', 'gpu'].includes(requestedBackend)) {
  throw new Error('AMELIO_TF_BACKEND must be auto, cpu, or gpu.');
}

const REQUIRED_CUDA_LIBRARIES = [
  'libcudart.so.11.0',
  'libcublas.so.11',
  'libcublasLt.so.11',
  'libcufft.so.10',
  'libcusolver.so.11',
  'libcusparse.so.11',
  'libcudnn.so.8'
];

function inspectCudaRuntime() {
  if (process.platform !== 'linux') {
    return { available: false, missing_libraries: REQUIRED_CUDA_LIBRARIES.slice(), nvidia_smi_available: false };
  }

  const linker = spawnSync('ldconfig', ['-p'], { encoding: 'utf8' });
  const linkerOutput = linker.status === 0 ? linker.stdout : '';
  const searchPaths = (process.env.LD_LIBRARY_PATH || '').split(':').filter(Boolean);
  const missing = REQUIRED_CUDA_LIBRARIES.filter(library => {
    if (linkerOutput.includes(library)) return false;
    return !searchPaths.some(directory => {
      try {
        return require('node:fs').readdirSync(directory).some(file => file === library || file.startsWith(library + '.'));
      } catch (_) {
        return false;
      }
    });
  });
  const nvidiaSmi = spawnSync('nvidia-smi', ['-L'], { encoding: 'utf8' });
  return {
    available: missing.length === 0 && nvidiaSmi.status === 0 && /GPU 0:/i.test(nvidiaSmi.stdout || ''),
    missing_libraries: missing,
    nvidia_smi_available: nvidiaSmi.status === 0
  };
}

let tf;
let runtimePackage = '@tensorflow/tfjs';
let gpuLoadError = null;
let nativeGpuPackageLoaded = false;

if (requestedBackend !== 'cpu') {
  try {
    // The native GPU binding requires CUDA 11.x and cuDNN 8 libraries.
    tf = require('@tensorflow/tfjs-node-gpu');
    nativeGpuPackageLoaded = true;
    runtimePackage = '@tensorflow/tfjs-node-gpu';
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

if (nativeGpuPackageLoaded) {
  const cuda = inspectCudaRuntime();
  if (!cuda.available) {
    const details = 'Missing CUDA/cuDNN libraries: ' + cuda.missing_libraries.join(', ');
    if (requestedBackend === 'gpu') {
      throw new Error('GPU backend was requested, but its CUDA runtime prerequisites are missing. ' + details);
    }
    gpuLoadError = new Error(details);
    tf = require('@tensorflow/tfjs');
    runtimePackage = '@tensorflow/tfjs';
    nativeGpuPackageLoaded = false;
  }
}

if (!tf) tf = require('@tensorflow/tfjs');

async function initializeBackend() {
  if (nativeGpuPackageLoaded) {
    const selected = await tf.setBackend('tensorflow');
    if (!selected) throw new Error('TensorFlow native backend is not registered.');
    await tf.ready();
    return {
      requested: requestedBackend,
      backend: tf.getBackend(),
      runtime_package: runtimePackage,
      accelerator: 'nvidia-cuda-runtime-available',
      gpu_runtime: 'cuda-prerequisites-present; confirm GPU utilization during training',
      missing_cuda_libraries: [],
      fallback_reason: null
    };
  }

  const selected = await tf.setBackend('cpu');
  if (!selected) throw new Error('TensorFlow.js CPU backend could not be selected.');
  await tf.ready();
  const cuda = inspectCudaRuntime();
  return {
    requested: requestedBackend,
    backend: tf.getBackend(),
    runtime_package: runtimePackage,
    accelerator: 'cpu',
    gpu_runtime: 'unavailable',
    missing_cuda_libraries: cuda.missing_libraries,
    nvidia_smi_available: cuda.nvidia_smi_available,
    fallback_reason: gpuLoadError ? gpuLoadError.message : null
  };
}

module.exports = { tf, initializeBackend };
