
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import bgImage2 from "../../assets/bg-image2.svg";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Animated WebGL Spiral Background
function VortexBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
    });

    if (!gl) return;

    const vertexShaderSource = `
      attribute vec2 aPosition;
      varying vec2 vUv;

      void main() {
        vUv = aPosition * 0.5 + 0.5;
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const fragmentShaderSource = `
      precision highp float;

      varying vec2 vUv;

      uniform sampler2D uTexture;
      uniform vec2 uResolution;
      uniform vec2 uImageSize;
      uniform float uTime;

      void main() {
        float screenAspect = uResolution.x / uResolution.y;
        float imageAspect = uImageSize.x / uImageSize.y;

        vec2 p = vUv - 0.5;
        p.x *= screenAspect;

        float radius = length(p);
        float angle = atan(p.y, p.x);

        float spiral = 2.8 * exp(-radius * 1.7);
        float rotation = uTime * 0.12;

        angle += spiral + rotation;

        p = vec2(cos(angle), sin(angle)) * radius;

        float zoom = 1.12 + sin(uTime * 0.45) * 0.035;
        p *= zoom;

        vec2 uv = p;
        uv.x /= screenAspect;
        uv += 0.5;

        if (imageAspect > screenAspect) {
          uv.x = (uv.x - 0.5) * (screenAspect / imageAspect) + 0.5;
        } else {
          uv.y = (uv.y - 0.5) * (imageAspect / screenAspect) + 0.5;
        }

        vec4 color = texture2D(uTexture, uv);

        gl_FragColor = color;
      }
    `;

    const createShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };

    const vertexShader = createShader(
      gl.VERTEX_SHADER,
      vertexShaderSource
    );

    const fragmentShader = createShader(
      gl.FRAGMENT_SHADER,
      fragmentShaderSource
    );

    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);

    const buffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(
      program,
      "aPosition"
    );

    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(
      positionLocation,
      2,
      gl.FLOAT,
      false,
      0,
      0
    );

    const texture = gl.createTexture();

    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const image = new Image();
    image.src = bgImage2;

    let animationFrame;
    let startTime = null;
    let isDisposed = false;

    const resolutionLocation = gl.getUniformLocation(
      program,
      "uResolution"
    );

    const imageSizeLocation = gl.getUniformLocation(
      program,
      "uImageSize"
    );

    const timeLocation = gl.getUniformLocation(program, "uTime");

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.uniform2f(
        resolutionLocation,
        canvas.width,
        canvas.height
      );
    };

    const render = (timestamp) => {
      if (isDisposed) return;

      if (!startTime) startTime = timestamp;

      const elapsed = (timestamp - startTime) / 1000;

      gl.uniform1f(timeLocation, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animationFrame = requestAnimationFrame(render);
    };

    image.onload = () => {
      if (isDisposed) return;

      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image
      );

      gl.uniform1i(
        gl.getUniformLocation(program, "uTexture"),
        0
      );

      gl.uniform2f(
        imageSizeLocation,
        image.naturalWidth,
        image.naturalHeight
      );

      resize();
      animationFrame = requestAnimationFrame(render);
    };

    image.onerror = () => {
      console.error("Failed to load vortex background image.");
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    return () => {
      isDisposed = true;

      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();

      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none bg-[#050303]">
      <canvas
        ref={canvasRef}
        className="w-full h-full block opacity-60"
      />
    </div>
  );
}

const CASE_STUDIES = [
  {
    id: "ai-product-development",
    title: "AI Product Development",
    description: "Build next-gen products with AI at the core.",
    image: "/images/aiproductdevelopment.png",
  },
  {
    id: "generative-ai-solutions",
    title: "Generative AI Solutions",
    description: "Content, images, and media generation for your brand.",
    image: "/images/generativeai.png",
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    description: "Automate operations, support and business workflows.",
    image: "/images/aiautomation.png",
  },
  {
    id: "ai-chatbots-agents",
    title: "AI Chatbots & Assistants",
    description: "Smart, domain-trained chatbots for your business.",
    image: "/images/aichatbots.png",
  },
];

export default function AiSolutionsCaseStudySection({
  items = CASE_STUDIES,
  onSelectCase,
}) {
  const sectionRef = useRef(null);

  const eyebrowRef = useRef(null);
  const line1Ref = useRef(null);
  const line4Ref = useRef(null);
  const paraRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;

    if (!root) return;

    let isCancelled = false;
    let ctx;

    const init = async () => {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      if (isCancelled) return;

      ctx = gsap.context(() => {
        // Split heading lines separately
        const split1 = SplitText.create(line1Ref.current, {
          type: "chars",
        });

        const split4 = SplitText.create(line4Ref.current, {
          type: "chars",
        });

        const splitPara = SplitText.create(paraRef.current, {
          type: "lines",
          mask: "lines",
        });

        const headingChars = [
          ...(split1.chars || []),
          ...(split4.chars || []),
        ];

        const paraLines = splitPara.lines || [];

        gsap.set(eyebrowRef.current, {
          y: 16,
          autoAlpha: 0,
        });

        gsap.set(headingChars, {
          y: 26,
          autoAlpha: 0,
        });

        gsap.set(paraLines, {
          yPercent: 105,
          autoAlpha: 0,
        });

        // Header Reveal
        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            end: "top 30%",
            scrub: 0.65,
          },
        });

        introTl
          .to(
            eyebrowRef.current,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.2,
              ease: "power2.out",
            },
            0.08
          )
          .to(
            headingChars,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.35,
              stagger: {
                each: 0.012,
                from: "start",
              },
              ease: "power3.out",
            },
            0.14
          )
          .to(
            paraLines,
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.3,
              stagger: 0.07,
              ease: "power3.out",
            },
            0.28
          );

        return () => {
          split1.revert();
          split4.revert();
          splitPara.revert();
        };
      }, root);

      ScrollTrigger.refresh();
    };

    init();

    return () => {
      isCancelled = true;
      ctx?.revert();
    };
  }, [items]);

  return (
    <section
      ref={sectionRef}
      id="case-study"
      className="relative isolate z-10 w-full overflow-hidden bg-[#050303] text-white pt-36 pb-20 lg:pt-48 lg:pb-28"
    >
      {/* Animated Spiral Background */}
      <VortexBackground />

      {/* Section Content */}
      <div className="container-fluid relative z-10">
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">

          {/* Header */}
          <div className="max-w-[920px] mx-auto text-center">
            <p
              ref={eyebrowRef}
              className="text-[#DC2D26]"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: "14px",
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
              What We Do
            </p>

            <h3 className="mt-4 overflow-visible font-futura-headline font-bold text-white text-[38px] leading-[46px] sm:text-[52px] sm:leading-[62px] lg:text-[60px] lg:leading-[73px] tracking-[-0.02em]">
              <span
                ref={line1Ref}
                className="block"
              >
                Intelligent Digital Solutions for
              </span>

              <span
                ref={line4Ref}
                className="block font-instrument-serif mt-[-20px] italic font-normal text-[#DC2D26]"
              >
             Modern Businesses
              </span>
            </h3>

            <p
              ref={paraRef}
              className="mt-4 max-w-[660px] mx-auto text-[#D4D4D8] text-[22px] max-3xl:text-[16px]  max-3xl:mt-4"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
              }}
            >
          We help businesses make the most of modern technology through creative digital development, AI integration, and intelligent automation. Our solutions are designed to simplify complex processes, improve productivity, and create better digital experiences.
            </p>
          </div>

          {/* Cards - Normal Layout */}
          <div className="mt-14 grid grid-cols-1  lg:grid-cols-4 gap-5">
            {items.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectCase?.(item)}
                className="group relative rounded-[16px] border border-white/10 hover:border-[#DC2D26]/70 bg-[#0d0909]/90 p-4 flex flex-col cursor-pointer transition-colors duration-300"
              >
                <div className="relative h-[220px] sm:h-[240px] w-full rounded-[12px] overflow-hidden bg-zinc-900 shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="pt-5 pb-2 px-1 flex-1 text-left">
                  <h6
                    className="font-futura-headline font-bold text-white "
                    style={{ lineHeight: "100%" }}
                  >
                    {item.title}
                  </h6>

                  <p
                    className="mt-3 text-[#A1A1AA] text-[17px] max-3xl:text-[15px]"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 400,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
