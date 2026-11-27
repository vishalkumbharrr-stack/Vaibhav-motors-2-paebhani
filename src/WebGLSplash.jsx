import React, { useEffect, useRef } from 'react';
import * as ogl from 'ogl';
import './WebGLSplash.css';

const vertex = `
	attribute vec2 uv;
	attribute vec2 position;
	varying vec2 vUv;
	void main() {
			vUv = uv;
			gl_Position = vec4(position, 0, 1);
	}
`;

const fragment = `
	precision highp float;
	precision highp int;
	uniform sampler2D tWater;
	uniform sampler2D tFlow;
	uniform float uTime;
	varying vec2 vUv;
	uniform vec4 res;
	uniform vec2 img;

	vec2 centeredAspectRatio(vec2 uvs, vec2 factor){
			return uvs * factor - factor /2. + 0.5;
	}

	void main() {
		vec3 flow = texture2D(tFlow, vUv).rgb;
		vec2 uv = .5 * gl_FragCoord.xy / res.xy ;
		vec2 myUV = (uv - vec2(0.5))*res.zw + vec2(0.5);
		myUV -= flow.xy * (0.15 * 1.2);

		vec2 myUV2 = (uv - vec2(0.5))*res.zw + vec2(0.5);
		myUV2 -= flow.xy * (0.125 * 1.2);

		vec2 myUV3 = (uv - vec2(0.5))*res.zw + vec2(0.5);
		myUV3 -= flow.xy * (0.10 * 1.4);

		vec3 tex = texture2D(tWater, myUV).rgb;
		vec3 tex2 = texture2D(tWater, myUV2).rgb;
		vec3 tex3 = texture2D(tWater, myUV3).rgb;

		gl_FragColor = vec4(tex.r, tex2.g, tex3.b, 1.0);
	}
`;

function WebGLSplash({ onFinish }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 2000); // 2 सेकंदानंतर होम पेजवर जाईल
    return () => clearTimeout(timer);
  }, [onFinish]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const _size = [2048, 1638];
    const renderer = new ogl.Renderer({ dpr: 2 });
    const gl = renderer.gl;
    
    container.appendChild(gl.canvas);

    let aspect = 1;
    let mouse = new ogl.Vec2(-1);
    let velocity = new ogl.Vec2();
    
    let flowmap = new ogl.Flowmap(gl, {
      falloff: 0.3,
      dissipation: 0.92,
      alpha: 0.5
    });

    let geometry = new ogl.Geometry(gl, {
      position: { size: 2, data: new Float32Array([-1, -1, 3, -1, -1, 3]) },
      uv: { size: 2, data: new Float32Array([0, 0, 2, 0, 0, 2]) }
    });

    let texture = new ogl.Texture(gl, {
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR
    });

    let img = new Image();
    img.onload = () => (texture.image = img);
    img.crossOrigin = "Anonymous";
    
    // इथे तुम्ही तुमच्या आवडीचा रंगीत फोटो टाकू शकता
    img.src = "https://robindelaporte.fr/codepen/bg3.jpg";

    let a1, a2;
    let imageAspect = _size[1] / _size[0];
    
    let program = new ogl.Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        tWater: { value: texture },
        res: { value: new ogl.Vec4(window.innerWidth, window.innerHeight, 1, 1) },
        img: { value: new ogl.Vec2(_size[1], _size[0]) },
        tFlow: flowmap.uniform
      }
    });

    let mesh = new ogl.Mesh(gl, { geometry, program });

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      
      gl.canvas.width = width * 2.0;
      gl.canvas.height = height * 2.0;
      gl.canvas.style.width = width + "px";
      gl.canvas.style.height = height + "px";

      if (height / width < imageAspect) {
        a1 = 1;
        a2 = height / width / imageAspect;
      } else {
        a1 = width / height * imageAspect;
        a2 = 1;
      }

      mesh.program.uniforms.res.value = new ogl.Vec4(width, height, a1, a2);
      renderer.setSize(width, height);
      aspect = width / height;
    };

    window.addEventListener("resize", resize, false);
    resize();

    let lastTime;
    let lastMouse = new ogl.Vec2();

    const updateMouse = (e) => {
      if (e.changedTouches && e.changedTouches.length) {
        e.x = e.changedTouches[0].pageX;
        e.y = e.changedTouches[0].pageY;
      }
      if (e.x === undefined) {
        e.x = e.pageX;
        e.y = e.pageY;
      }
      
      mouse.set(e.x / gl.renderer.width, 1.0 - e.y / gl.renderer.height);
      
      if (!lastTime) {
        lastTime = performance.now();
        lastMouse.set(e.x, e.y);
      }

      let deltaX = e.x - lastMouse.x;
      let deltaY = e.y - lastMouse.y;

      lastMouse.set(e.x, e.y);
      let time = performance.now();
      let delta = Math.max(10.4, time - lastTime);
      lastTime = time;
      velocity.x = deltaX / delta;
      velocity.y = deltaY / delta;
      velocity.needsUpdate = true;
    };

    const isTouchCapable = "ontouchstart" in window;
    if (isTouchCapable) {
      window.addEventListener("touchstart", updateMouse, false);
      window.addEventListener("touchmove", updateMouse, { passive: false });
    } else {
      window.addEventListener("mousemove", updateMouse, false);
    }

    let reqId;
    const update = (t) => {
      reqId = requestAnimationFrame(update);
      
      if (!velocity.needsUpdate) {
        mouse.set(-1);
        velocity.set(0);
      }
      velocity.needsUpdate = false;
      
      flowmap.aspect = aspect;
      flowmap.mouse.copy(mouse);
      flowmap.velocity.lerp(velocity, velocity.len ? 0.15 : 0.1);
      flowmap.update();
      
      program.uniforms.uTime.value = t * 0.01;
      renderer.render({ scene: mesh });
    };
    
    reqId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener("resize", resize);
      if (isTouchCapable) {
        window.removeEventListener("touchstart", updateMouse);
        window.removeEventListener("touchmove", updateMouse);
      } else {
        window.removeEventListener("mousemove", updateMouse);
      }
      if (container.contains(gl.canvas)) {
        container.removeChild(gl.canvas);
      }
    };
  }, []);

      return (
    <div className="webgl-splash-wrapper" ref={containerRef}>
      <svg className="svg-mask" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <mask id="text-mask">
            <rect width="100%" height="100%" fill="white" />
            
            {/* मास्कच्या आतला मजकूर - इथे stroke="black" आणि strokeWidth="3" टाकल्यामुळे छिद्र मोठं होईल आणि टेक्स्ट जाड दिसेल */}
            <text 
              x="50%" 
              y="40%" 
              dominantBaseline="middle" 
              textAnchor="middle" 
              fontSize="12vw" 
              fontWeight="900" 
              fontFamily="'Poppins', sans-serif" 
              fill="black" 
              stroke="black"
              strokeWidth="5"
              letterSpacing="5"
            >
              VAIBHAV 
            </text>
            <text 
              x="50%" 
              y="60%" 
              dominantBaseline="middle" 
              textAnchor="middle" 
              fontSize="12vw" 
              fontWeight="900" 
              fontFamily="'Poppins', sans-serif" 
              fill="black" 
              stroke="black"
              strokeWidth="0"
              letterSpacing="-12"
            >
               MOTORS
            </text>
            
            
          </mask>
        </defs>
        
        {/* बॅकग्राउंड */}
        <rect width="100%" height="100%" fill="#FFFFFF" mask="url(#text-mask)" />

        {/* बाहेरची काळी बॉर्डर - इथे strokeWidth="6" केल्यामुळे बाहेरची बॉर्डर पण जाड दिसेल */}
        {/* <text 
          x="50%" 
          y="50%" 
          dominantBaseline="middle" 
          textAnchor="middle" 
          fontSize="12vw" 
          fontWeight="900" 
          fontFamily="'Poppins', sans-serif" 
          fill="transparent" 
          stroke="#000000" 
          strokeWidth="6" 
          letterSpacing="2"
        >
          VAIBHAV 
        </text> */}
      </svg>
    </div>
  );
}

export default WebGLSplash;