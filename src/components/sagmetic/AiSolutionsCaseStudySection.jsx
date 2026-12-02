
import { useEffect, useMemo, useRef } from "react";
import SliderImport from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import bgImage2 from "../../assets/bg-image2.svg";

import modern1 from "../../assets/modern1.png";
import modern2 from "../../assets/modern2.png";
import modern3 from "../../assets/modern3.png";
import modern4 from "../../assets/modern4.png";

// Handle module export
const Slider =
  typeof SliderImport === "function"
    ? SliderImport
    : SliderImport.default;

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
      -1, -1, 1, -1, -1, 1,
      -1, 1, 1, -1, 1, 1,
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

    const timeLocation = gl.getUniformLocation(
      program,
      "uTime"
    );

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

// Case Studies
const CASE_STUDIES = [
  {
    id: "ai-product-development",
    title: "AI Product Development",
    description: "Build next-gen products with AI at the core.",
    image: modern1,
  },
  {
    id: "generative-ai-solutions",
    title: "Generative AI Solutions",
    description: "Content, images, and media generation for your brand.",
    image: modern2,
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    description: "Automate operations, support and business workflows.",
    image: modern3,
  },
  {
    id: "ai-chatbots-agents",
    title: "AI Chatbots & Assistants",
    description: "Smart, domain-trained chatbots for your business.",
    image: modern4,
  },
];

export default function AiSolutionsCaseStudySection({
  items = CASE_STUDIES,
  onSelectCase,
}) {
  const sectionRef = useRef(null);
  const pointerDownRef = useRef({ x: 0, y: 0 });

  // Ensure enough slides for seamless infinite cloning across all breakpoints
  const sliderItems = useMemo(() => {
    if (!items.length) return [];
    const minSlides = 8;
    const repeats = Math.ceil(minSlides / items.length);

    return Array.from({ length: repeats }, (_, repeatIndex) =>
      items.map((item, itemIndex) => ({
        ...item,
        _slideKey: `${item.id ?? itemIndex}-${repeatIndex}`,
      }))
    ).flat();
  }, [items]);

  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 6500,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    pauseOnFocus: false,
    swipeToSlide: true,
    draggable: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const handleCardPointerDown = (e) => {
    pointerDownRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleCardClick = (e, item) => {
    const distance = Math.hypot(
      e.clientX - pointerDownRef.current.x,
      e.clientY - pointerDownRef.current.y
    );
    if (distance < 8) {
      onSelectCase?.(item);
    }
  };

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

            <h3 className="mt-4 overflow-visible font-futura-headline font-bold text-white">
              Intelligent Digital Solutions for{" "}
              <span className="inline-block font-instrument-serif mt-[-20px] italic font-normal text-[#DC2D26]">
                Modern Businesses
              </span>
            </h3>

            <p
              className="mt-4 max-w-[890px] mx-auto text-[#D4D4D8] text-[22px] max-3xl:text-[16px] max-3xl:mt-4"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
              }}
            >
              We help businesses make the most of modern technology through
              creative digital development, AI integration, and intelligent
              automation. Our solutions are designed to simplify complex
              processes, improve productivity, and create better digital
              experiences.
            </p>
          </div>

          {/* Continuous Infinite Slick Slider */}
          <div className="mt-14 -mx-2.5 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
            <Slider
              {...sliderSettings}
              className="[&_.slick-track]:!flex [&_.slick-track]:items-stretch [&_.slick-slide]:!h-auto [&_.slick-slide>div]:h-full [&_.slick-list]:py-3"
            >
              {sliderItems.map((item) => (
                <div key={item._slideKey} className="px-2.5 h-full outline-none">
                  <article
                    onPointerDown={handleCardPointerDown}
                    onClick={(e) => handleCardClick(e, item)}
                    className="group relative h-full rounded-[16px] border border-white/10 hover:border-[#DC2D26]/70 hover:shadow-[0_12px_36px_-12px_rgba(220,45,38,0.28)] bg-[#0d0909]/90 p-4 flex flex-col cursor-pointer transition-all duration-300"
                  >
                    <div className="relative h-[220px] sm:h-[240px] w-full rounded-[12px] overflow-hidden bg-zinc-900 shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        draggable={false}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="pt-5 pb-2 px-1 text-left flex-1 flex flex-col">
                      <h6
                        className="font-futura-headline font-bold text-white"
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
                </div>
              ))}
            </Slider>
          </div>

        </div>
      </div>
    </section>
  );
}
