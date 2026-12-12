const vertexSource = `
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;
attribute vec4 lighting;
uniform float codePhase;
uniform vec2 angles;
uniform vec2 framing;
varying vec2 texcoord;
varying mediump vec3 studio;
varying mediump float bounce;

vec3 rotate(vec3 point) {
  float cy = cos(angles.x), sy = sin(angles.x);
  float cx = cos(angles.y), sx = sin(angles.y);
  vec3 yaw = vec3(cy * point.x + sy * point.z, point.y, cy * point.z - sy * point.x);
  return vec3(yaw.x, cx * yaw.y - sx * yaw.z, sx * yaw.y + cx * yaw.z);
}

void main() {
  vec3 pivot = vec3(0., -.1, .1);
  vec3 point = rotate(position - pivot) + pivot;
  gl_Position = vec4(point.xy * framing, -point.z * .5, 1.);
  texcoord = uv;
  vec3 dir = normalize(vec3(-.72, .84, 1.));
  float delta = max(0., dot(rotate(normal), dir)) - max(0., dot(normal, dir));
  studio = lighting.xyz + vec3(.12 * delta, 0., 0.);
  // A soft upward sweep follows the code track behind the portrait.
  float sweep = 1. + .105 * sin(4. * point.y - 6.2831853 * codePhase);
  float facing = clamp(.8 + .26 * rotate(normal).x, .55, 1.05);
  bounce = lighting.w * sweep * facing;
}
`;

const fragmentSource = `
precision mediump float;
uniform sampler2D surface;
varying vec2 texcoord;
varying mediump vec3 studio;
varying mediump float bounce;
void main() {
  vec3 color = texture2D(surface, texcoord).rgb;
  float gray = dot(color, vec3(.2126, .7152, .0722));
  bool green = color.g > color.r * 1.28 && color.g > color.b * 1.55 && color.g > .5;
  float tone = gray * studio.x + studio.y;
  tone += studio.z * (1. - smoothstep(.22, .62, tone));
  gl_FragColor = vec4(green ? color : vec3(tone) + bounce * vec3(.036, .068, .004), 1.);
}
`;

function compile(gl, kind, source) {
  const shader = gl.createShader(kind);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
  return shader;
}

async function loadMesh() {
  const response = await fetch(new URL("./assets/Portrait.glb", import.meta.url));
  if (!response.ok) throw Error("Portrait model unavailable");
  const bytes = await response.arrayBuffer();
  const header = new DataView(bytes);
  if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2) throw Error("Invalid GLB");
  const jsonLength = header.getUint32(12, true);
  const model = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 20, jsonLength)));
  const binaryOffset = 28 + jsonLength;
  const primitive = model.meshes[0].primitives[0];
  const material = model.materials[primitive.material].pbrMetallicRoughness;
  const image = model.images[model.textures[material.baseColorTexture.index].source];
  const view = model.bufferViews[image.bufferView];
  const bitmap = await createImageBitmap(new Blob([
    new Uint8Array(bytes, binaryOffset + view.byteOffset, view.byteLength)
  ], { type: image.mimeType }));

  function accessor(index, ArrayType, components) {
    const entry = model.accessors[index];
    const buffer = model.bufferViews[entry.bufferView];
    return new ArrayType(bytes, binaryOffset + buffer.byteOffset + (entry.byteOffset ?? 0), entry.count * components);
  }

  return {
    bitmap,
    positions: accessor(primitive.attributes.POSITION, Float32Array, 3),
    normals: accessor(primitive.attributes.NORMAL, Float32Array, 3),
    uv: accessor(primitive.attributes.TEXCOORD_0, Float32Array, 2),
    indices: accessor(primitive.indices, Uint32Array, 1)
  };
}

async function createRenderer(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl || !gl.getExtension("OES_element_index_uint")) throw Error("WebGL mesh unavailable");
  const [mesh, response] = await Promise.all([
    loadMesh(),
    fetch(new URL("./assets/PortraitStudio.bin?v=rim", import.meta.url))
  ]);
  if (!response.ok) throw Error("Portrait lighting unavailable");
  // Per vertex: diffuse, highlight, shadow lift, code reflection.
  const lighting = new Float32Array(await response.arrayBuffer());
  if (lighting.length !== mesh.positions.length / 3 * 4) throw Error("Portrait lighting mismatch");
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);

  for (const [name, values, size, stride = 0] of [
    ["lighting", lighting, 4],
    ["position", mesh.positions, 3], ["normal", mesh.normals, 3], ["uv", mesh.uv, 2]
  ]) {
    const location = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, 0);
  }

  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mesh.bitmap);
  mesh.bitmap.close();
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  const angles = gl.getUniformLocation(program, "angles");
  const framing = gl.getUniformLocation(program, "framing");
  const codePhase = gl.getUniformLocation(program, "codePhase");
  return (yaw, pitch, progress) => {
    const height = Math.min(1200, Math.max(480, Math.round(canvas.clientHeight * devicePixelRatio)));
    const width = Math.round(height * canvas.clientWidth / canvas.clientHeight);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(angles, yaw, pitch);
    gl.uniform1f(codePhase, progress);
    // Keep the entire mesh in frame as its projected silhouette widens.
    const fit = Math.max(1, (.973 + .59 * Math.abs(yaw)) / .98, (.971 + .75 * Math.abs(pitch)) / .98);
    const scale = 1.02 / fit;
    gl.uniform2f(framing, scale * height / width, scale);
    gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_INT, 0);
  };
}

export function mountPortrait(figure, reducedMotion) {
  const canvas = figure.querySelector("canvas");
  const marker = document.querySelector(".ScaleMarker");
  const desktop = matchMedia("(min-width: 1100px) and (hover: hover) and (pointer: fine)");
  let visible = false;
  let requested = false;
  let draw;
  let frame = 0;
  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let previousFrame = 0;
  let swayTime = 0;
  let idleTimer;
  const codeTrack = figure.querySelector(".PortraitCodeTrack");
  let scrollAnimation;

  async function start() {
    if (requested || reducedMotion.matches) return;
    requested = true;
    try {
      draw = await createRenderer(canvas);
      update();
    } catch (error) {
      console.info("Static portrait:", error.message);
    }
  }

  function tick(now) {
    frame = 0;
    if (!draw || !visible || document.hidden || reducedMotion.matches) return;
    const elapsed = previousFrame ? Math.min(now - previousFrame, 50) : 1000 / 60;
    previousFrame = now;
    if (!desktop.matches) {
      swayTime += elapsed;
      targetYaw = Math.sin(swayTime / 1500) * .13;
      targetPitch = 0;
    }
    const ease = 1 - Math.exp(-elapsed / 155);
    yaw += (targetYaw - yaw) * ease;
    pitch += (targetPitch - pitch) * ease;
    canvas.hidden = false;
    if (!scrollAnimation || scrollAnimation.playState === "idle") {
      scrollAnimation = codeTrack.getAnimations().find(a => a.animationName === "PortraitCodeScroll");
    }
    const progress = scrollAnimation?.effect.getComputedTiming().progress ?? 0;
    draw(yaw, pitch, progress);
    if (desktop.matches) marker.style.setProperty("--marker-offset", `${yaw * 130}px`);
    if (!desktop.matches || Math.abs(yaw - targetYaw) + Math.abs(pitch - targetPitch) > .0007) {
      update();
    } else if (scrollAnimation?.playState === "running") {
      // Only a subtle change in light remains when the mouse is still.
      idleTimer = setTimeout(update, 160);
    }
  }

  function update() {
    clearTimeout(idleTimer);
    if (frame || !draw || !visible || document.hidden || reducedMotion.matches) return;
    frame = requestAnimationFrame(tick);
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    update();
  }).observe(figure);

  addEventListener("pointermove", event => {
    if (!desktop.matches || event.pointerType !== "mouse" || !visible) return;
    targetYaw = (2 * event.clientX / innerWidth - 1) * .36;
    targetPitch = (2 * event.clientY / innerHeight - 1) * -.20;
    start();
    update();
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", () => {
    targetYaw = 0;
    targetPitch = 0;
    update();
  });
  document.addEventListener("visibilitychange", update);
  desktop.addEventListener("change", () => {
    targetYaw = 0;
    targetPitch = 0;
    swayTime = 0;
    if (visible) start();
    update();
  });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      canvas.hidden = true;
      marker.style.removeProperty("--marker-offset");
      return;
    }
    if (!desktop.matches && visible) start();
    update();
  });
  canvas.addEventListener("webglcontextlost", () => {
    draw = null;
    canvas.hidden = true;
    marker.style.removeProperty("--marker-offset");
  });
}
