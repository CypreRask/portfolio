import { useEffect, useRef, useState } from "react";

// Original procedural specimen: a folded toroidal membrane, rendered without textures.
const vertex = `
attribute vec2 aSeed;
uniform float uTime; uniform float uScroll; uniform vec2 uPointer;
uniform float uAspect; uniform float uDpr;
varying vec3 vColor; varying float vAlpha;
void main() {
  float a = aSeed.x * 6.2831853; float b = aSeed.y * 6.2831853; float t = uTime * .13;
  float fold = sin(a * 3. + b * 2. + t) * .16 + cos(b * 5. - t) * .06;
  float r = .72 + .20 * cos(b) + fold;
  vec3 p = vec3(r*cos(a), r*sin(a), .30*sin(b)+.13*sin(a*3.+t));
  p.xy *= 1. + .07*sin(a*5. + t);
  float rx = .80 + uPointer.y*.16 + uScroll*.7;
  float ry = -.35 + uPointer.x*.2 + t*.25;
  p.yz = mat2(cos(rx),-sin(rx),sin(rx),cos(rx))*p.yz;
  p.xz = mat2(cos(ry),-sin(ry),sin(ry),cos(ry))*p.xz;
  float rz = -.4 + uScroll*.6;
  p.xy = mat2(cos(rz),-sin(rz),sin(rz),cos(rz))*p.xy;
  float depth = 2.5 - p.z;
  vec2 pos = p.xy * (2.15/depth) * (1.+uScroll*.8); pos.x /= uAspect;
  gl_Position = vec4(pos,0.,1.);
  gl_PointSize = clamp((2.0 + pow(aSeed.y,5.)*1.7)*uDpr*(2./depth),1.4,6.);
  float amber = smoothstep(-.4,.8,sin(a+1.2)+p.z*.4);
  vColor = mix(vec3(.36,.95,.58),vec3(1.,.68,.30),amber);
  vAlpha = (.40 + smoothstep(-.4,.6,p.z)*.70) * (.75+.25*sin(b*15.+a*4.));
}`;
const fragment = `precision mediump float;
varying vec3 vColor; varying float vAlpha;
void main(){float d=length(gl_PointCoord-.5); if(d>.5)discard;
gl_FragColor=vec4(vColor,vAlpha*pow(1.-d*2.,.9));}`;

export default function LivingMatter({
  paused,
  reduced,
}: {
  paused: boolean;
  reduced: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [available, setAvailable] = useState(true);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = new URLSearchParams(location.search).has("no-webgl")
      ? null
      : canvas.getContext("webgl", {
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
        });
    if (!gl) {
      setAvailable(false);
      return;
    }
    let disposed = false,
      raf = 0,
      visible = true,
      last = 0,
      elapsed = 0;
    let frames = 0,
      submitMs = 0,
      sampleTime = 0,
      sampleFrames = 0,
      previousFrame = 0;
    const pointer = [0, 0],
      target = [0, 0];
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        throw new Error("Shader compilation failed");
      }
      return shader;
    };
    let program: WebGLProgram, vs: WebGLShader, fs: WebGLShader;
    try {
      vs = compile(gl.VERTEX_SHADER, vertex);
      fs = compile(gl.FRAGMENT_SHADER, fragment);
      program = gl.createProgram()!;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS))
        throw new Error("Shader link failed");
    } catch {
      setAvailable(false);
      return;
    }
    gl.useProgram(program);
    const mobile = matchMedia("(max-width: 700px)").matches;
    const count = mobile ? 18000 : 42000;
    const seeds = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      seeds[i * 2] = (i % 700) / 700;
      seeds[i * 2 + 1] = Math.floor(i / 700) / (count / 700);
    }
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    const attribute = gl.getAttribLocation(program, "aSeed");
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
    const uniforms = Object.fromEntries(
      ["uTime", "uScroll", "uPointer", "uAspect", "uDpr"].map((n) => [
        n,
        gl.getUniformLocation(program, n),
      ]),
    );
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect(),
        dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uniforms.uAspect, width / height);
      gl.uniform1f(uniforms.uDpr, dpr);
    };
    const draw = (now: number) => {
      if (disposed || document.hidden || !visible || paused) return;
      if (now - last >= 16 || reduced) {
        const submitStart = performance.now();
        elapsed += Math.min(now - last, 50) / 1000;
        last = now;
        pointer[0] += (target[0] - pointer[0]) * 0.06;
        pointer[1] += (target[1] - pointer[1]) * 0.06;
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uniforms.uTime, reduced ? 4 : elapsed);
        gl.uniform1f(
          uniforms.uScroll,
          reduced ? 0 : Math.min(scrollY / innerHeight, 1.6),
        );
        gl.uniform2f(uniforms.uPointer, pointer[0], pointer[1]);
        gl.drawArrays(gl.POINTS, 0, count);
        frames++;
        submitMs += performance.now() - submitStart;
        if (previousFrame && now - previousFrame < 200) {
          sampleTime += now - previousFrame;
          sampleFrames++;
        }
        previousFrame = now;
        if (frames % 30 === 0 || reduced)
          canvas.dataset.renderStats = JSON.stringify({
            points: count,
            frames,
            fps:
              Math.round((sampleFrames / Math.max(sampleTime, 1)) * 10000) / 10,
            meanSubmitMs: Math.round((submitMs / frames) * 1000) / 1000,
            dpr: Math.min(devicePixelRatio, 1.5),
          });
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      canvas.dataset.renderState = paused
        ? "paused"
        : document.hidden
          ? "hidden"
          : !visible
            ? "offscreen"
            : reduced
              ? "static"
              : "running";
      if (!document.hidden && visible && !paused) {
        last = performance.now() - 30;
        raf = requestAnimationFrame(draw);
      }
    };
    const move = (e: PointerEvent) => {
      target[0] = (e.clientX / innerWidth - 0.5) * 2;
      target[1] = (e.clientY / innerHeight - 0.5) * 2;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    const onResize = () => {
      resize();
      start();
    };
    const lost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      setAvailable(false);
    };
    observer.observe(canvas);
    resize();
    start();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      canvas.removeEventListener("webglcontextlost", lost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [paused, reduced]);
  return (
    <div
      className={`living-matter ${available ? "" : "fallback-matter"}`}
      aria-hidden="true"
    >
      <div className="matter-halo" />
      <canvas ref={ref} />
      {!available && (
        <div className="fallback-rings">
          {Array.from({ length: 18 }, (_, i) => (
            <i
              key={i}
              style={{ transform: `rotate(${i * 10}deg) rotateY(${i * 7}deg)` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
