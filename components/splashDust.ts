/** Bụi sáng cuộn quanh biểu tượng 21. Card đồ họa tự tính vị trí từng hạt nên hàng chục nghìn hạt vẫn nhẹ. */
const DUST = {
  count: 42000,
  countSmall: 18000,
  /** Góc nghiêng của đĩa bụi so với phương ngang, và độ dẹt của đĩa. */
  roll: -0.26,
  flat: 0.24,
  /** Số giây để hạt sát biểu tượng bay hết một vòng; càng xa càng chậm. */
  turn: 30,
};

const VERTEX = `
precision highp float;
attribute vec4 seed;
uniform vec2 size;      // cỡ khung vẽ
uniform float unit;     // bán kính biểu tượng
uniform float time, show, dot, flat_, roll, turn;
varying float light;
const float TAU = 6.2831853;
void main() {
  float grain = fract(seed.w * 7.31);
  vec2 p; float r;
  if (seed.w < 0.2) {
    // Một phần hạt ôm sát thành viền sáng quanh biểu tượng.
    r = 1.075 + 0.16 * pow(seed.x, 3.0);
    float a = seed.y * TAU - time * TAU / turn;
    p = vec2(cos(a), sin(a)) * r;
    light = (0.25 + 0.75 * grain * grain) * (0.62 - 0.38 * cos(a - 0.35));
  } else {
    r = 1.1 + 3.6 * pow(seed.x, 2.3);
    float a = seed.y * TAU - time * TAU / turn * pow(1.1 / r, 1.5);
    float depth = sin(a);
    p = vec2(cos(a) * r, depth * r * flat_ + (seed.z - 0.5) * (0.1 + 0.42 * fract(seed.z * 91.7) * fract(seed.z * 37.3)) * r);
    float far = max(length(p), 0.001);
    // Nửa đĩa phía sau bị bẻ cong, vòng lên trên và xuống dưới biểu tượng.
    if (depth < 0.0) {
      float bend = 0.5 * (far + sqrt(far * far + 3.4 * -depth * (2.0 + depth))) / far;
      p *= bend;
      if (seed.z > 0.72) p.y = -p.y;
    }
    light = (0.34 + 1.3 * grain * grain * grain) * pow(1.1 / r, 0.75) * (1.0 - 0.35 * cos(a));
    light *= smoothstep(4.7, 2.6, r);
  }
  // Không phủ lên biểu tượng.
  light *= smoothstep(1.01, 1.07, length(p)) * show;
  float c = cos(roll), s = sin(roll);
  p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * unit;
  gl_Position = vec4(p.x / size.x * 2.0, -p.y / size.y * 2.0, 0.0, 1.0);
  gl_PointSize = dot * (1.0 + 1.1 * pow(grain, 5.0));
}`;

const FRAGMENT = `
precision mediump float;
uniform vec3 color;
varying float light;
void main() {
  float a = min(light, 1.0) * smoothstep(1.0, 0.35, length(gl_PointCoord * 2.0 - 1.0));
  gl_FragColor = vec4(color * a, a);
}`;

export type DustFrame = { unit: number; time: number; show: number };

/** Trả về null nếu máy không vẽ được; khi đó màn mở đầu chỉ có chữ. */
export function createDust(canvas: HTMLCanvasElement, color: [number, number, number]) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const seeds = new Float32Array(DUST.count * 4).map(() => Math.random());
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  const seed = gl.getAttribLocation(program, "seed");
  gl.enableVertexAttribArray(seed);
  gl.vertexAttribPointer(seed, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = { size: at("size"), unit: at("unit"), time: at("time"), show: at("show"), dot: at("dot") };
  gl.uniform3f(at("color"), ...color);
  gl.uniform1f(at("flat_"), DUST.flat);
  gl.uniform1f(at("roll"), DUST.roll);
  gl.uniform1f(at("turn"), DUST.turn);

  let count = DUST.count;
  let thin = 1;
  return {
    resize(width: number, height: number, ratio: number) {
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.size, width, height);
      gl.uniform1f(u.dot, 1.5 * ratio);
      count = width < 768 ? DUST.countSmall : DUST.count;
    },
    /** Máy không theo kịp thì vẽ ít hạt hơn. */
    lighten() { thin = Math.max(thin * 0.45, 0.2); },
    draw({ unit, time, show }: DustFrame) {
      gl.uniform1f(u.unit, unit);
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.show, show);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (show > 0) gl.drawArrays(gl.POINTS, 0, Math.round(count * thin));
    },
    dispose() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
