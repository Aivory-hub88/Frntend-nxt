import * as THREE from 'three';

// WebGL is optional here: hardware acceleration off, blocklisted GPUs and
// headless browsers have none. An uncaught renderer error inside an effect
// replaces the whole page with Next's error screen, so decorative scenes must
// handle its absence themselves.

/** A renderer, or null when this browser cannot create a WebGL context. */
export function createWebGLRenderer(
  params: THREE.WebGLRendererParameters
): THREE.WebGLRenderer | null {
  try {
    return new THREE.WebGLRenderer(params);
  } catch {
    return null;
  }
}

let supported: boolean | undefined;

/** For `<Canvas>`, which creates its renderer internally. Client only. */
export function hasWebGL(): boolean {
  if (supported === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2');
    supported = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return supported;
}
