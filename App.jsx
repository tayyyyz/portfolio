import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

import img1 from './pictures/1.jpg';
import img2 from './pictures/2.jpg';
import img3 from './pictures/3.jpg';
import img4 from './pictures/4.jpg';
import img5 from './pictures/5.jpg';

gsap.registerPlugin(ScrollTrigger);

const AMAZON_SLIDES = [
  {
    src: img1,
    title: 'MenuForm — Menú Principal & Código C++',
    desc: 'Pantalla de inicio con botones para Primer Nivel, Segundo Nivel, Instrucciones y Créditos junto a las cabeceras C++ en Visual Studio.',
  },
  {
    src: img2,
    title: 'Nivel 1 — Río Amazonas & Recolección de Monedas',
    desc: 'Exploración del mapa fluvial amazónico con HUD en tiempo real (Monedas y Vidas), aliados y enemigos patrullando el terreno.',
  },
  {
    src: img3,
    title: 'ExerciseForm — Desafío Matemático Dinámico',
    desc: 'Al tocar una moneda se despliega ExerciseForm con una operación matemática que el jugador debe resolver y verificar.',
  },
  {
    src: img4,
    title: 'MyForm2 — Segundo Nivel (Ciudad Subterránea)',
    desc: 'Segundo nivel ambientado en una ciudad subterránea nocturna con mayor densidad de enemigos y nuevas monedas por desbloquear.',
  },
  {
    src: img5,
    title: 'CreditosForm — Equipo Golden Goats',
    desc: 'Pantalla de créditos finales con arte pixelado de cascada amazónica y los integrantes del equipo de desarrollo.',
  },
];

function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [copied, setCopied] = useState(null);
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({ email: '', subject: '', message: '' });

  // Gallery Modal States
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);

  const marqueeRef = useRef(null);
  const sculptureContainerRef = useRef(null);
  const sculptureCanvasRef = useRef(null);
  const riskCanvasRef = useRef(null);
  const globalTechCanvasRef = useRef(null);

  // Gallery GSAP Refs
  const galleryBackdropRef = useRef(null);
  const galleryShellRef = useRef(null);
  const gallerySlideRef = useRef(null);
  const galleryCaptionRef = useRef(null);
  const isAnimatingSlide = useRef(false);
  const wheelLock = useRef(false);
  const touchStart = useRef({ x: 0, y: 0 });

  // 1. GSAP Bi-Directional Scroll Choreography, Spotlight, 3D Tilt & Magnetic Buttons
  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from('.hero-line', {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power4.out',
      });

      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.to('.hero-scroll-stage', {
        y: -55,
        scale: 0.97,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 45, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              end: 'top 65%',
              scrub: 0.75,
            },
          }
        );
      });

      gsap.utils.toArray('.reveal-card').forEach((card) => {
        const dir = card.getAttribute('data-scrub-dir');
        const xOffset = dir === 'left' ? -24 : dir === 'right' ? 24 : 0;
        gsap.fromTo(
          card,
          { y: 55, x: xOffset, scale: 0.95, opacity: 0 },
          {
            y: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 68%',
              scrub: 0.8,
            },
          }
        );
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setScrollPct(Math.round(pct * 100));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const onMouseMove = (e) => {
      document.querySelectorAll('.spotlight-card').forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const cleanups = [];
    document.querySelectorAll('.tilt-wrapper').forEach((wrap) => {
      const inner = wrap.querySelector('.tilt-inner');
      if (!inner) return;
      const onWrapMove = (e) => {
        const rect = wrap.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(inner, {
          rotateY: x * 4,
          rotateX: -y * 4,
          transformPerspective: 1000,
          duration: 0.35,
          ease: 'power2.out',
        });
      };
      const onWrapLeave = () => {
        gsap.to(inner, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power3.out' });
      };
      wrap.addEventListener('mousemove', onWrapMove);
      wrap.addEventListener('mouseleave', onWrapLeave);
      cleanups.push(() => {
        wrap.removeEventListener('mousemove', onWrapMove);
        wrap.removeEventListener('mouseleave', onWrapLeave);
      });
    });

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      const onBtnMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        gsap.to(btn, { x: dx * 0.22, y: dy * 0.22, duration: 0.3, ease: 'power2.out' });
      };
      const onBtnLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
      };
      btn.addEventListener('mousemove', onBtnMove);
      btn.addEventListener('mouseleave', onBtnLeave);
      cleanups.push(() => {
        btn.removeEventListener('mousemove', onBtnMove);
        btn.removeEventListener('mouseleave', onBtnLeave);
      });
    });

    return () => {
      ctx.revert();
      window.removeEventListener('load', onLoad);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  // 2. Full-Page Interactive Tech Neural-Grid Background Canvas
  useEffect(() => {
    const canvas = globalTechCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseX = -1000;
    let mouseY = -1000;
    let scrollOffset = window.scrollY;
    let rafId;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onScroll = () => {
      scrollOffset = window.scrollY;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const nodeCount = Math.min(60, Math.floor((width * height) / 22000));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.6 + 0.8,
    }));

    const animateTech = () => {
      ctx.clearRect(0, 0, width, height);

      const gridSpacing = 84;
      const offsetY = -(scrollOffset * 0.15) % gridSpacing;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.022)';
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = offsetY; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const renderY = (n.y - scrollOffset * 0.08 + height * 10) % height;
        const distMouse = Math.hypot(n.x - mouseX, renderY - mouseY);

        if (distMouse < 180) {
          const alpha = (1 - distMouse / 180) * 0.38;
          ctx.beginPath();
          ctx.moveTo(n.x, renderY);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = `rgba(251, 191, 36, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const mRenderY = (m.y - scrollOffset * 0.08 + height * 10) % height;
          const dist = Math.hypot(n.x - m.x, renderY - mRenderY);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.14;
            ctx.beginPath();
            ctx.moveTo(n.x, renderY);
            ctx.lineTo(m.x, mRenderY);
            ctx.strokeStyle = `rgba(245, 158, 11, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, renderY, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = distMouse < 180 ? 'rgba(251, 191, 36, 0.85)' : 'rgba(245, 158, 11, 0.35)';
        ctx.fill();
      }

      rafId = requestAnimationFrame(animateTech);
    };
    rafId = requestAnimationFrame(animateTech);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // 3. Three.js Interactive 3D Particle Sculpture in Hero
  useEffect(() => {
    const container = sculptureContainerRef.current;
    const canvas = sculptureCanvasRef.current;
    if (!container || !canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        renderer.setSize(rect.width, rect.height, false);
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    const torusGeo = new THREE.TorusKnotGeometry(1.32, 0.42, 160, 28, 2, 3);
    const icosaGeo = new THREE.IcosahedronGeometry(0.72, 2);

    const torusPos = torusGeo.attributes.position.array;
    const icosaPos = icosaGeo.attributes.position.array;
    const totalCount = torusPos.length / 3 + icosaPos.length / 3;

    const positions = new Float32Array(totalCount * 3);
    const basePositions = new Float32Array(totalCount * 3);
    const velocities = new Float32Array(totalCount * 3);
    const colors = new Float32Array(totalCount * 3);

    const cAmber = new THREE.Color('#FBBF24');
    const cOrange = new THREE.Color('#EA580C');
    const cWhite = new THREE.Color('#FFFBEB');

    let idx = 0;
    for (let i = 0; i < torusPos.length; i += 3) {
      positions[idx] = basePositions[idx] = torusPos[i];
      positions[idx + 1] = basePositions[idx + 1] = torusPos[i + 1];
      positions[idx + 2] = basePositions[idx + 2] = torusPos[i + 2];

      const mix = (torusPos[i + 1] + 1.8) / 3.6;
      const c = cOrange.clone().lerp(cAmber, Math.min(Math.max(mix, 0), 1));
      if (Math.random() > 0.88) c.lerp(cWhite, 0.7);
      colors[idx] = c.r;
      colors[idx + 1] = c.g;
      colors[idx + 2] = c.b;
      idx += 3;
    }

    for (let i = 0; i < icosaPos.length; i += 3) {
      positions[idx] = basePositions[idx] = icosaPos[i];
      positions[idx + 1] = basePositions[idx + 1] = icosaPos[i + 1];
      positions[idx + 2] = basePositions[idx + 2] = icosaPos[i + 2];

      colors[idx] = cWhite.r;
      colors[idx + 1] = cAmber.g;
      colors[idx + 2] = cAmber.b;
      idx += 3;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const pointCloud = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(pointCloud);

    const ringGeo = new THREE.RingGeometry(2.05, 2.075, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.22,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 2.6;
    orbitalRing.rotation.y = 0.25;
    scene.add(orbitalRing);

    let targetRotX = 0;
    let targetRotY = 0;
    const pointer3D = new THREE.Vector3(999, 999, 0);
    let isHovering = false;

    const handlePointerMove = (clientX, clientY) => {
      const normX = (clientX / window.innerWidth) * 2 - 1;
      const normY = -(clientY / window.innerHeight) * 2 + 1;
      targetRotY = normX * 0.75;
      targetRotX = -normY * 0.55;

      const rect = container.getBoundingClientRect();
      const localX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const localY = -((clientY - rect.top) / rect.height) * 2 + 1;
      if (Math.abs(localX) <= 1.2 && Math.abs(localY) <= 1.2) {
        isHovering = true;
        pointer3D.set(localX * 2.2, localY * 2.2, 0.8);
      } else {
        isHovering = false;
      }
    };

    const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches[0]) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onMouseLeave = () => {
      isHovering = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('mouseleave', onMouseLeave);

    let autoSpin = 0;
    let rafId;
    const animate3D = () => {
      autoSpin += 0.0045;
      pointCloud.rotation.y += (targetRotY + autoSpin - pointCloud.rotation.y) * 0.06;
      pointCloud.rotation.x += (targetRotX - pointCloud.rotation.x) * 0.06;
      orbitalRing.rotation.z -= 0.003;

      const posAttr = particleGeometry.attributes.position.array;
      const invMatrix = new THREE.Matrix4().copy(pointCloud.matrixWorld).invert();
      const localPointer = pointer3D.clone().applyMatrix4(invMatrix);

      for (let i = 0; i < posAttr.length; i += 3) {
        const bx = basePositions[i];
        const by = basePositions[i + 1];
        const bz = basePositions[i + 2];

        if (isHovering) {
          const dx = posAttr[i] - localPointer.x;
          const dy = posAttr[i + 1] - localPointer.y;
          const dz = posAttr[i + 2] - localPointer.z;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < 0.85 && distSq > 0.0001) {
            const force = (0.85 - distSq) * 0.045;
            velocities[i] += dx * force;
            velocities[i + 1] += dy * force;
            velocities[i + 2] += dz * force;
          }
        }

        velocities[i] += (bx - posAttr[i]) * 0.07;
        velocities[i + 1] += (by - posAttr[i + 1]) * 0.07;
        velocities[i + 2] += (bz - posAttr[i + 2]) * 0.07;

        velocities[i] *= 0.82;
        velocities[i + 1] *= 0.82;
        velocities[i + 2] *= 0.82;

        posAttr[i] += velocities[i];
        posAttr[i + 1] += velocities[i + 1];
        posAttr[i + 2] += velocities[i + 2];
      }

      particleGeometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate3D);
    };
    rafId = requestAnimationFrame(animate3D);

    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
      renderer.dispose();
    };
  }, []);

  // 4. Direction-Aware Kinetic Marquee
  useEffect(() => {
    const track = marqueeRef.current;
    if (!track) return;
    let marqueeX = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let direction = -1;
    let rafId;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      if (delta !== 0) {
        direction = delta > 0 ? -1 : 1;
        scrollVelocity = Math.min(Math.abs(delta) * 0.35, 14);
      }
      lastScrollY = currentY;
    };

    const animate = () => {
      const halfWidth = track.scrollWidth / 2;
      marqueeX += direction * (0.75 + scrollVelocity);
      scrollVelocity *= 0.9;
      if (marqueeX <= -halfWidth) marqueeX += halfWidth;
      else if (marqueeX >= 0) marqueeX -= halfWidth;
      track.style.transform = `translate3d(${marqueeX}px, 0, 0)`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // 5. Risk Monitor Stochastic Paths Canvas
  useEffect(() => {
    const canvas = riskCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;
    let rafId;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const lines = 7;
      for (let l = 0; l < lines; l++) {
        ctx.beginPath();
        for (let x = 0; x <= canvas.width; x += 8) {
          const progress = x / canvas.width;
          const wave =
            Math.sin(progress * 5 + phase + l * 0.9) * (14 * progress) +
            Math.cos(progress * 9 - phase * 0.7 + l) * (7 * progress);
          const y = canvas.height * 0.52 + wave + (l - 3) * 4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          l === 3 ? 'rgba(251, 191, 36, 0.85)' : `rgba(234, 88, 12, ${0.18 + (l % 3) * 0.08})`;
        ctx.lineWidth = l === 3 ? 2 : 1.1;
        ctx.stroke();
      }
      phase += 0.025;
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // 6. Gallery Open/Close/Navigate Animations & Keyboard Listeners
  const openGallery = (idx = 0) => {
    setSlideIdx(idx);
    setGalleryOpen(true);
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      if (galleryBackdropRef.current && galleryShellRef.current) {
        gsap.fromTo(galleryBackdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' });
        gsap.fromTo(
          galleryShellRef.current,
          { opacity: 0, scale: 0.9, y: 28, filter: 'blur(8px)' },
          { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power4.out' }
        );
      }
    });
  };

  const closeGallery = () => {
    if (galleryBackdropRef.current && galleryShellRef.current) {
      gsap.to(galleryBackdropRef.current, { opacity: 0, duration: 0.3, ease: 'power2.in' });
      gsap.to(galleryShellRef.current, {
        opacity: 0,
        scale: 0.92,
        y: 22,
        filter: 'blur(6px)',
        duration: 0.32,
        ease: 'power3.in',
        onComplete: () => {
          setGalleryOpen(false);
          document.body.style.overflow = '';
        },
      });
    } else {
      setGalleryOpen(false);
      document.body.style.overflow = '';
    }
  };

  const goToSlide = (nextIdx, dirHint = 0) => {
    if (isAnimatingSlide.current || nextIdx === slideIdx) return;
    isAnimatingSlide.current = true;
    const dir = dirHint !== 0 ? dirHint : nextIdx > slideIdx ? 1 : -1;

    gsap.to([gallerySlideRef.current, galleryCaptionRef.current], {
      x: -dir * 45,
      opacity: 0,
      scale: 0.97,
      duration: 0.24,
      ease: 'power2.in',
      onComplete: () => {
        setSlideIdx(nextIdx);
        requestAnimationFrame(() => {
          gsap.fromTo(
            [gallerySlideRef.current, galleryCaptionRef.current],
            { x: dir * 45, opacity: 0, scale: 0.97 },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 0.42,
              ease: 'power3.out',
              onComplete: () => {
                isAnimatingSlide.current = false;
              },
            }
          );
        });
      },
    });
  };

  const stepGallery = (delta) => {
    const nextIdx = (slideIdx + delta + AMAZON_SLIDES.length) % AMAZON_SLIDES.length;
    goToSlide(nextIdx, delta);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (galleryOpen) {
        if (e.key === 'Escape') closeGallery();
        else if (e.key === 'ArrowRight') stepGallery(1);
        else if (e.key === 'ArrowLeft') stepGallery(-1);
        return;
      }
      if (e.key === 'Escape') {
        setCvOpen(false);
        setCertOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleGalleryWheel = (e) => {
    e.preventDefault();
    if (wheelLock.current || isAnimatingSlide.current) return;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 12) return;
    wheelLock.current = true;
    stepGallery(delta > 0 ? 1 : -1);
    setTimeout(() => {
      wheelLock.current = false;
    }, 420);
  };

  const handleCopy = (value, key) => {
    navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(`From: ${formData.email}\n\n${formData.message}`);
    setSent(true);
    window.location.href = `mailto:alejandroatmbrit@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setSent(false);
      setFormData({ email: '', subject: '', message: '' });
    }, 3200);
  };

  const currentSlide = AMAZON_SLIDES[slideIdx];

  return (
    <>
      {/* Full-Page Interactive Tech Neural-Grid Canvas */}
      <canvas ref={globalTechCanvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />

      {/* Top Scroll Progress Ribbon */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 shadow-[0_0_14px_rgba(245,158,11,0.85)] z-[95] pointer-events-none"
        style={{ width: `${scrollPct}%` }}
      />

      {/* Floating Telemetry Pill */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B0B0C]/90 backdrop-blur-md border border-white/10 font-mono text-[11px] text-zinc-400 shadow-lg pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        <span>SCROLL {String(scrollPct).padStart(3, '0')}%</span>
      </div>

      {/* HEADER NAVIGATION */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/[0.06] bg-[#050505]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a
            href="#home"
            className="brand-logo-anim group inline-flex items-center gap-0.5 text-lg sm:text-2xl font-medium tracking-tight text-white transition-all"
          >
            <span className="font-mono text-amber-400/75 group-hover:text-amber-300 group-hover:-translate-x-1 transition-all duration-300 text-base sm:text-xl">
              &lt;
            </span>
            <span className="group-hover:tracking-normal transition-all duration-300">Alejandro</span>
            <span className="font-extrabold brand-dev-animated group-hover:drop-shadow-[0_0_14px_rgba(245,158,11,0.75)] transition-all duration-300">
              Dev
            </span>
            <span className="font-mono text-amber-400/75 group-hover:text-amber-300 group-hover:translate-x-1 transition-all duration-300 text-base sm:text-xl">
              /&gt;
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-[0.16em] text-zinc-400">
            <a href="#home" className="hover:text-white transition-colors py-2">HOME</a>
            <a href="#projects" className="hover:text-white transition-colors py-2">PROJECTS</a>
            <a href="#experience" className="hover:text-white transition-colors py-2">EXPERIENCE</a>
            <a href="#about" className="hover:text-white transition-colors py-2">ABOUT ME</a>
            <a href="#contact" className="hover:text-white transition-colors py-2">CONTACT</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCvOpen(true)}
              className="magnetic-btn px-4 py-2 rounded-full text-xs font-bold bg-zinc-100 text-zinc-950 hover:bg-amber-400 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              Resume / CV
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-amber-500/15 border border-white/10 hover:border-amber-500/40 text-xs font-mono text-zinc-200 transition-colors"
            >
              <span>MENU</span>
              <svg className="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="8" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE & TABLET RIGHT SLIDE-OUT DRAWER */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        className={`fixed top-0 right-0 bottom-0 z-[75] w-[82%] max-w-xs bg-[#09090B]/95 backdrop-blur-2xl border-l border-white/10 p-6 flex flex-col justify-between transition-transform duration-300 ease-out md:hidden shadow-2xl ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <span className="font-mono text-xs tracking-widest text-amber-400 uppercase">Navigation</span>
            <button
              onClick={() => setDrawerOpen(false)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs"
            >
              ✕
            </button>
          </div>

          <nav className="mt-6 flex flex-col space-y-2">
            {[
              { href: '#home', label: 'Home', num: '01' },
              { href: '#projects', label: 'Projects', num: '02' },
              { href: '#experience', label: 'Experience', num: '03' },
              { href: '#about', label: 'About & Stack', num: '04' },
              { href: '#contact', label: 'Contact', num: '05' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/[0.04] text-zinc-200 hover:text-amber-400 font-semibold transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-zinc-600">{item.num}</span>
              </a>
            ))}
          </nav>

          <div className="mt-6 p-4 rounded-xl bg-amber-500/[0.06] border border-amber-500/25">
            <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400 mb-1">
              Status • Germany
            </p>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Available for Werkstudent &amp; Software Engineering Internship roles in Potsdam / Berlin.
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-5 border-t border-white/10">
          <button
            onClick={() => {
              setDrawerOpen(false);
              setCvOpen(true);
            }}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-600 text-zinc-950 font-bold text-xs tracking-wide"
          >
            View / Print CV
          </button>
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 px-1">
            <a href="https://www.linkedin.com/in/alejandrotaymarquez" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
              LINKEDIN ↗
            </a>
            <a href="https://github.com/tayyyyz" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
              GITHUB ↗
            </a>
          </div>
        </div>
      </aside>

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-amber-500/[0.08] rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[440px] h-[440px] bg-orange-600/[0.07] rounded-full blur-[130px] pointer-events-none" />

        <div className="hero-scroll-stage relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            <div className="lg:col-span-7">
              <div className="hero-reveal inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full student-pill mb-7">
                <svg className="w-4 h-4 text-amber-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 3h12l4 6-10 13L2 9z" />
                  <path d="M11 3 8 9l4 13 4-13-3-6" />
                  <path d="M2 9h20" />
                </svg>
                <span className="text-xs sm:text-sm font-medium text-zinc-100 tracking-wide">
                  Student • Seeking Werkstudent / Internship in Germany
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl xl:text-[66px] font-extrabold tracking-tight leading-[1.06] mb-6">
                <span className="line-mask">
                  <span className="hero-line block text-white">Hi, I'm Alejandro</span>
                </span>
                <span className="line-mask">
                  <span className="hero-line block text-amber-gradient">Aspiring Full Stack</span>
                </span>
                <span className="line-mask">
                  <span className="hero-line block text-amber-gradient">Developer</span>
                </span>
              </h1>

              <p className="hero-reveal text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-9 font-normal">
                Software Engineering student at{' '}
                <span className="text-zinc-200 font-medium">Gisma University of Applied Sciences</span>{' '}
                (Potsdam/Berlin). I build clean, reliable full-stack applications with{' '}
                <span className="text-zinc-200">Python, React, FastAPI, C++, Java, and MySQL</span>{' '}
                while continuously learning modern software architecture.
              </p>

              <div className="hero-reveal flex flex-wrap items-center gap-3.5 sm:gap-4">
                <button
                  onClick={() => setCvOpen(true)}
                  className="magnetic-btn group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E4E4E7] hover:bg-amber-400 text-zinc-950 font-bold text-sm transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.14)]"
                >
                  <span>CV / Resume</span>
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                </button>

                <a
                  href="https://www.linkedin.com/in/alejandrotaymarquez"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B0B0C] hover:bg-zinc-900 text-white font-semibold text-sm border border-white/15 hover:border-amber-500/50 transition-all duration-300"
                >
                  <span>LinkedIn</span>
                  <svg className="w-4 h-4 text-zinc-400 group-hover:text-amber-400 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                </a>

                <a
                  href="https://github.com/tayyyyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-transparent hover:bg-white/[0.04] text-zinc-300 hover:text-amber-400 font-mono text-xs border border-white/10 transition-all duration-300"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>@tayyyyz</span>
                </a>
              </div>
            </div>

            {/* Interactive 3D Particle Sculpture */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div
                ref={sculptureContainerRef}
                className="relative w-full h-[320px] sm:h-[390px] lg:h-[440px] flex items-center justify-center select-none"
              >
                <canvas ref={sculptureCanvasRef} className="w-full h-full block" />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[10px] tracking-widest text-zinc-400 uppercase pointer-events-none whitespace-nowrap">
                  Interactive 3D Core • Move Cursor
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTION-AWARE KINETIC MARQUEE */}
      <section className="relative z-10 py-7 border-y border-white/[0.06] bg-[#070708]/90 backdrop-blur-md overflow-hidden select-none">
        <div
          ref={marqueeRef}
          className="marquee-track flex items-center gap-10 text-2xl md:text-4xl font-extrabold tracking-tight uppercase"
        >
          {['PYTHON', 'REACT & VITE', 'FASTAPI', 'C++ & JAVA', 'MYSQL & DATABASES', 'QUANTITATIVE RISK'].map(
            (item, idx) => (
              <React.Fragment key={`a-${idx}`}>
                <span className={idx % 2 === 0 ? 'text-zinc-800' : 'text-zinc-300'}>{item}</span>
                <span className={idx % 2 === 0 ? 'text-amber-500' : 'text-orange-500'}>✦</span>
              </React.Fragment>
            )
          )}
          {['PYTHON', 'REACT & VITE', 'FASTAPI', 'C++ & JAVA', 'MYSQL & DATABASES', 'QUANTITATIVE RISK'].map(
            (item, idx) => (
              <React.Fragment key={`b-${idx}`}>
                <span className={idx % 2 === 0 ? 'text-zinc-800' : 'text-zinc-300'}>{item}</span>
                <span className={idx % 2 === 0 ? 'text-amber-500' : 'text-orange-500'}>✦</span>
              </React.Fragment>
            )
          )}
        </div>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section id="projects" className="py-24 sm:py-28 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 reveal-section">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-amber-gradient inline-block">
              Featured Projects
            </h2>
            <div className="underline-glow mx-auto mt-3 mb-4" />
            <p className="text-zinc-400 text-base md:text-lg">
              A selection of my recent full-stack, quantitative, and systems engineering work.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 1. Risk Monitor */}
            <div className="tilt-wrapper lg:col-span-12">
              <a
                href="https://github.com/tayyyyz/risk-monitor"
                target="_blank"
                rel="noopener noreferrer"
                className="tilt-inner spotlight-card p-6 sm:p-8 md:p-9 block group reveal-card"
                data-scrub-dir="up"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400">
                        Featured Full-Stack Engine
                      </span>
                      <span className="font-mono text-xs text-zinc-500">React + FastAPI</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-amber-400 transition-colors mb-3">
                      Risk Monitor — Quantitative Risk Analysis
                    </h3>

                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6">
                      Full-stack risk-monitoring web application built with a{' '}
                      <span className="text-zinc-200 font-medium">React + Vite</span> frontend and a{' '}
                      <span className="text-zinc-200 font-medium">FastAPI / Python</span> backend. Implements
                      quantitative financial risk modeling including{' '}
                      <span className="text-zinc-200">
                        Value at Risk (VaR), Conditional VaR (CVaR), Monte Carlo simulations
                      </span>
                      , and scenario stress testing.
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/30 text-amber-400">
                          Python / FastAPI
                        </span>
                        <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/30 text-amber-400">
                          React + Vite
                        </span>
                        <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/30 text-amber-400">
                          Monte Carlo &amp; VaR
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 group-hover:text-amber-300 transition-colors">
                        <span>View on GitHub ↗</span>
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative h-52 rounded-xl bg-[#070708] border border-white/[0.08] overflow-hidden p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between z-10">
                      <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                        MONTE CARLO PATHS // 95% VAR
                      </span>
                      <span className="font-mono text-[11px] text-amber-400 font-semibold">
                        tayyyyz/risk-monitor
                      </span>
                    </div>
                    <canvas ref={riskCanvasRef} className="absolute inset-0 w-full h-full" />
                    <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/5">
                      <span>VaR • CVaR • Stress Test</span>
                      <span className="text-amber-400">GitHub Repo →</span>
                    </div>
                  </div>
                </div>
              </a>
            </div>

            {/* 2. Ecobyte (SOON...) */}
            <div className="tilt-wrapper lg:col-span-12">
              <div
                className="tilt-inner spotlight-card p-6 sm:p-8 border-amber-500/25 reveal-card"
                data-scrub-dir="up"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="soon-shimmer inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                        <span>In Active Development • Soon...</span>
                      </span>
                      <span className="font-mono text-xs text-zinc-500">Circular Economy &amp; Sustainability</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                      Ecobyte — Circular Reuse &amp; Donation Locator
                    </h3>

                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-5">
                      Currently building <span className="text-zinc-200 font-medium">Ecobyte</span>, a web platform that
                      connects communities with the nearest <span className="text-zinc-200">clothing donation drop-offs</span>,{' '}
                      <span className="text-zinc-200">recycling collection points</span>, and curated{' '}
                      <span className="text-zinc-200">second-hand shops</span>—encouraging garment reuse and sustainable
                      consumption instead of textile waste.
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/30 text-amber-400">
                        Geolocation &amp; Maps
                      </span>
                      <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/30 text-amber-400">
                        React + Full Stack
                      </span>
                      <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/30 text-amber-400">
                        Second-Hand &amp; Recycling
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col items-start md:items-end justify-center">
                    <div className="px-5 py-3.5 rounded-2xl bg-[#070708] border border-amber-500/30 text-center">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
                        Release Status
                      </p>
                      <div className="font-mono text-lg font-extrabold text-amber-gradient tracking-wider flex items-center justify-center">
                        <span>LAUNCHING SOON</span>
                        <span className="soon-dot-1 ml-0.5">.</span>
                        <span className="soon-dot-2">.</span>
                        <span className="soon-dot-3">.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. The Defenders of the Amazon (with Ver detalles Gallery) */}
            <div className="tilt-wrapper lg:col-span-6">
              <div
                className="tilt-inner spotlight-card p-6 sm:p-7 md:p-8 flex flex-col justify-between group reveal-card h-full"
                data-scrub-dir="left"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      The Defenders of the Amazon
                    </h3>
                    <div className="shrink-0 w-11 h-11 flex items-center justify-center">
                      <svg viewBox="0 0 44 48" className="w-11 h-11">
                        <polygon points="22,2 41,13 41,35 22,46 3,35 3,13" fill="#F59E0B" />
                        <text
                          x="22"
                          y="28"
                          textAnchor="middle"
                          fill="#050505"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          fontWeight="800"
                          fontSize="11.5"
                        >
                          C++
                        </text>
                      </svg>
                    </div>
                  </div>

                  <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
                    A two-player mathematical game developed in <span className="text-zinc-200 font-medium">C++</span> with
                    Windows Forms &amp; pixel graphics that challenges players with logical and numerical problems: players collect coins
                    only by answering the linked math question correctly; first to three valid coins wins.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/35 text-amber-400">
                      C++
                    </span>
                    <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/35 text-amber-400">
                      2D Game
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={() => openGallery(0)}
                      className="magnetic-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-amber-500/20 border border-amber-500/40 text-amber-300 font-semibold text-xs transition-all"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <rect x="3" y="3" width="18" height="18" rx="3" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                      <span>Ver detalles</span>
                    </button>

                    <a
                      href="https://github.com/tayyyyz/Mathematical-Game"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="magnetic-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 hover:brightness-110 text-zinc-950 font-bold text-xs transition-all shadow-[0_0_18px_rgba(245,158,11,0.28)]"
                    >
                      <span>GitHub ↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Personal Portfolio Architecture */}
            <div className="tilt-wrapper lg:col-span-6">
              <div
                className="tilt-inner spotlight-card p-6 sm:p-7 md:p-8 flex flex-col justify-between group reveal-card h-full"
                data-scrub-dir="right"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      Personal Portfolio Architecture
                    </h3>
                    <div className="shrink-0 w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-mono text-xs font-bold">
                      &lt;/&gt;
                    </div>
                  </div>

                  <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
                    Responsive developer portfolio deployed on <span className="text-zinc-200 font-medium">Vercel</span>{' '}
                    with reusable <span className="text-zinc-200">React</span> components,{' '}
                    <span className="text-zinc-200">Tailwind CSS</span> styling, interactive Three.js 3D graphics, and
                    bi-directional GSAP scroll choreography.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/35 text-amber-400">
                      React &amp; Vite
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/[0.08] border border-amber-500/35 text-amber-400">
                      Tailwind &amp; GSAP
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <a
                      href="https://github.com/tayyyyz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-zinc-400 hover:text-amber-400 transition-colors"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href="https://tay-portfolio.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                    >
                      <span>Live site ↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & LEADERSHIP SECTION */}
      <section id="experience" className="py-24 border-t border-white/[0.06] relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 reveal-section">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-amber-gradient inline-block">
              Experience &amp; Leadership
            </h2>
            <div className="underline-glow mx-auto mt-3 mb-4" />
            <p className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto">
              Hands-on operational discipline in Germany combined with event coordination and community impact.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Work Experience: Grindhouse Burgers */}
            <div className="tilt-wrapper lg:col-span-6">
              <div
                className="tilt-inner spotlight-card p-6 sm:p-7 md:p-8 reveal-card flex flex-col justify-between h-full"
                data-scrub-dir="left"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400">
                      Work Experience • Germany
                    </span>
                    <span className="font-mono text-xs text-amber-300 font-semibold">05.2025 – Present</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-1">Kitchen Team Member</h3>
                  <p className="text-amber-400 font-medium text-sm mb-5">Grindhouse Burgers — Germany</p>

                  <ul className="space-y-3 text-sm text-zinc-400 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <span className="text-amber-500 mt-1">▸</span>
                      <span>
                        Executed high-volume food preparation and station workflows under intense peak-hour pressure
                        while maintaining strict quality and hygiene standards.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-amber-500 mt-1">▸</span>
                      <span>
                        Collaborated in a fast-paced, multicultural German workplace, strengthening cross-functional
                        communication, time management, and operational reliability.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-amber-500 mt-1">▸</span>
                      <span>
                        Demonstrated strong work ethic (<span className="text-zinc-200">Arbeitsmoral</span>) and
                        adaptability while balancing full-time Software Engineering studies.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                  <span className="text-xs font-mono px-3 py-1 rounded-md bg-white/[0.03] text-zinc-300 border border-white/5">
                    High-Pressure Execution
                  </span>
                  <span className="text-xs font-mono px-3 py-1 rounded-md bg-white/[0.03] text-zinc-300 border border-white/5">
                    Teamwork
                  </span>
                  <span className="text-xs font-mono px-3 py-1 rounded-md bg-white/[0.03] text-zinc-300 border border-white/5">
                    Reliability
                  </span>
                </div>
              </div>
            </div>

            {/* Volunteering & Certificate */}
            <div className="tilt-wrapper lg:col-span-6">
              <div
                className="tilt-inner spotlight-card p-6 sm:p-7 md:p-8 reveal-card flex flex-col justify-between h-full"
                data-scrub-dir="right"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400">
                      Volunteering &amp; Community
                    </span>
                    <span className="font-mono text-xs text-zinc-500">2022 – 2025</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.02] border border-amber-500/20 mb-5">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-white">Event Coordinator Volunteer</h3>
                        <p className="text-xs font-mono text-amber-400">
                          Gisma University of Applied Sciences &amp; GGG • Berlin Campus (06.11.2025)
                        </p>
                      </div>
                      <button
                        onClick={() => setCertOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-semibold transition-colors"
                      >
                        <span>View Certificate</span>
                      </button>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Coordinated venue logistics, participant engagement, and event communications at the GGG Summer
                      Career Fair in Berlin.
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-zinc-200">Digital Volunteer — Liga contra el Cáncer</p>
                        <p className="text-xs text-zinc-400">
                          Digital health-awareness campaigns; online outreach reaching 500+ people.
                        </p>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 shrink-0">2023</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-zinc-200">Animal Caretaker — Asociación KP</p>
                        <p className="text-xs text-zinc-400">Animal care, rehabilitation, and adoption support.</p>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 shrink-0">2023</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-zinc-200">Research Assistant — Poverty Alleviation Initiative</p>
                        <p className="text-xs text-zinc-400">Socioeconomic research and community data analysis in Peru.</p>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 shrink-0">2022</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT & TECHNICAL STACK SECTION */}
      <section id="about" className="py-24 border-t border-white/[0.06] relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 reveal-section">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-amber-gradient inline-block">
              About &amp; Technical Stack
            </h2>
            <div className="underline-glow mx-auto mt-3 mb-4" />
            <p className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto">
              Academic foundation, languages, and engineering toolkit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Education */}
            <div className="tilt-wrapper lg:col-span-6">
              <div className="tilt-inner spotlight-card p-6 sm:p-7 md:p-8 reveal-card h-full" data-scrub-dir="left">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>Education &amp; Certifications</span>
                </h3>

                <div className="space-y-6 border-l border-amber-500/25 pl-5 ml-1">
                  <div className="relative">
                    <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <h4 className="font-bold text-white text-base">Gisma University of Applied Sciences</h4>
                      <span className="font-mono text-xs text-amber-400">Sep 2024 – Jun 2028</span>
                    </div>
                    <p className="text-xs font-mono text-zinc-400 mb-1.5">
                      B.Sc. Software Engineering • Potsdam / Berlin, Germany
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Coursework: Software Architecture, System Design, Databases, MySQL, Project Management,
                      Programming (Python, Java, C++), Agile Methods.
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <h4 className="font-bold text-zinc-200 text-base">
                        Peruvian University of Applied Sciences (UPC)
                      </h4>
                      <span className="font-mono text-xs text-zinc-500">Mar 2023 – Dec 2023</span>
                    </div>
                    <p className="text-xs font-mono text-zinc-400 mb-1">
                      Software Engineering Studies (Transferred to Gisma) • Lima
                    </p>
                    <p className="text-xs text-zinc-400">
                      GPA: 16.9/20 (~2.3 German scale) • Algorithms, Data Structures, Calculus I.
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <h4 className="font-bold text-zinc-200 text-sm">
                        Santo Domingo el Apóstol — High School Diploma
                      </h4>
                      <span className="font-mono text-xs text-zinc-500">2022</span>
                    </div>
                    <p className="text-xs text-zinc-400">GPA 17/20 • Graduated in the top 15% of the class.</p>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <p className="text-xs font-semibold text-amber-400">Cambridge English: B2 First</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">FCE Upper-Intermediate Certified (2024)</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <p className="text-xs font-semibold text-amber-400">Microsoft Excel Advanced</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">Data Analysis &amp; Modeling (2023)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Toolkit */}
            <div className="tilt-wrapper lg:col-span-6">
              <div
                className="tilt-inner spotlight-card p-6 sm:p-7 md:p-8 reveal-card flex flex-col justify-between h-full"
                data-scrub-dir="right"
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-orange-500" />
                    <span>Technical Toolkit</span>
                  </h3>

                  <div className="space-y-5">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2.5">
                        Programming Languages
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {['Python', 'JavaScript', 'C++', 'Java'].map((lang) => (
                          <span
                            key={lang}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/10 border border-amber-500/30 text-amber-300"
                          >
                            {lang}
                          </span>
                        ))}
                        {['TypeScript (Basic)', 'HTML5 & CSS3'].map((lang) => (
                          <span
                            key={lang}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/10 text-zinc-200"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2.5">
                        Web, Backend &amp; Databases
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {['React', 'Vite', 'FastAPI', 'MySQL', 'Databases'].map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/10 border border-amber-500/30 text-amber-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {['Tailwind CSS', 'Node.js', 'REST APIs'].map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/10 text-zinc-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2.5">
                        Core Concepts &amp; Tools
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {['Git & GitHub', 'Data Structures & Algorithms', 'Software Architecture', 'Agile / Scrum'].map(
                          (tool) => (
                            <span
                              key={tool}
                              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/10 text-zinc-300"
                            >
                              {tool}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-white/[0.06]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
                    Spoken Languages
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <p className="text-xs font-bold text-white">Spanish</p>
                      <p className="text-[11px] font-mono text-amber-400 mt-0.5">Native</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <p className="text-xs font-bold text-white">English</p>
                      <p className="text-[11px] font-mono text-amber-400 mt-0.5">B2 (Cambridge)</p>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-500/[0.06] border border-amber-500/25">
                      <p className="text-xs font-bold text-white">German</p>
                      <p className="text-[11px] font-mono text-amber-400 mt-0.5">A2 (Active)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 sm:py-28 border-t border-white/[0.06] relative z-10 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[620px] h-[300px] bg-orange-600/[0.08] rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-14 reveal-section">
            <p className="font-mono text-xs tracking-[0.2em] text-amber-400 uppercase mb-4">
              OPEN FOR WERKSTUDENT &amp; INTERNSHIP ROLES IN GERMANY
            </p>
            <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-4">
              Get In <span className="text-amber-gradient">Touch</span>
            </h2>
            <div className="underline-glow mx-auto mb-5" />
            <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto">
              Have an opportunity, project, or question? Send me a message directly or reach out via email and phone.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="spotlight-card p-6 reveal-card" data-scrub-dir="left">
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-3">Direct Contact</p>

                <div className="space-y-3">
                  <button
                    onClick={() => handleCopy('alejandroatmbrit@gmail.com', 'email')}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-amber-500/40 text-xs sm:text-sm font-mono text-zinc-200 flex items-center justify-between gap-2 transition-all"
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <span className="text-amber-400">✉</span>
                      <span className="truncate">alejandroatmbrit@gmail.com</span>
                    </span>
                    <span className="text-[11px] text-amber-400 shrink-0">
                      {copied === 'email' ? 'Copied ✓' : 'Copy'}
                    </span>
                  </button>

                  <button
                    onClick={() => handleCopy('+49 176 84527281', 'phone')}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-amber-500/40 text-xs sm:text-sm font-mono text-zinc-200 flex items-center justify-between gap-2 transition-all"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-amber-400">☎</span>
                      <span>+49 176 84527281</span>
                    </span>
                    <span className="text-[11px] text-amber-400 shrink-0">
                      {copied === 'phone' ? 'Copied ✓' : 'Copy'}
                    </span>
                  </button>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-400">
                  <a href="https://www.linkedin.com/in/alejandrotaymarquez" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                    LINKEDIN ↗
                  </a>
                  <a href="https://github.com/tayyyyz" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                    GITHUB ↗
                  </a>
                  <button onClick={() => setCvOpen(true)} className="hover:text-amber-400 transition-colors uppercase">
                    CV / PDF
                  </button>
                </div>
              </div>

              <div className="spotlight-card p-6 reveal-card" data-scrub-dir="left">
                <p className="font-mono text-[11px] uppercase tracking-widest text-amber-400 mb-1.5">
                  Location &amp; Availability
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Based in <span className="text-white font-medium">Potsdam / Berlin</span>. Available immediately for
                  part-time <span className="text-white font-medium">Werkstudent</span> (up to 20h/week) or Software
                  Engineering internships.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="spotlight-card lg:col-span-7 p-6 sm:p-8 space-y-5 reveal-card"
              data-scrub-dir="right"
            >
              <div>
                <label htmlFor="sender-email" className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                  Your Email
                </label>
                <input
                  id="sender-email"
                  type="email"
                  required
                  placeholder="recruiter@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/10 focus:border-amber-500 focus:outline-none text-sm text-white placeholder-zinc-600 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message-subject" className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                  Subject
                </label>
                <input
                  id="message-subject"
                  type="text"
                  required
                  placeholder="Werkstudent / Software Engineering Internship Opportunity"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/10 focus:border-amber-500 focus:outline-none text-sm text-white placeholder-zinc-600 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message-body" className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message-body"
                  rows="5"
                  required
                  placeholder="Hi Alejandro, we saw your portfolio and would love to connect..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/10 focus:border-amber-500 focus:outline-none text-sm text-white placeholder-zinc-600 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="magnetic-btn w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 hover:brightness-110 text-zinc-950 font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(245,158,11,0.28)]"
              >
                {sent ? (
                  <span>✓ Opening Email Client...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/[0.06] text-center text-xs font-mono text-zinc-600 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 Alejandro Gabriel Tay Márquez. All rights reserved.</span>
          <span>Potsdam / Berlin, Germany</span>
        </div>
      </footer>

      {/* SOPHISTICATED GSAP GALLERY MODAL FOR "THE DEFENDERS OF THE AMAZON" */}
      {galleryOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6">
          <div
            ref={galleryBackdropRef}
            onClick={closeGallery}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl"
          />

          <div
            ref={galleryShellRef}
            className="relative z-10 w-full max-w-5xl bg-[#0B0B0D]/95 border border-white/15 rounded-3xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.9)] flex flex-col max-h-[92vh]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-white/10 bg-[#08080A]">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#F59E0B]" />
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white leading-tight">
                    The Defenders of the Amazon — Showcase
                  </h4>
                  <p className="font-mono text-[10px] text-zinc-400">
                    Scroll wheel, swipe, or use arrow keys to explore screenshots
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                  {String(slideIdx + 1).padStart(2, '0')} / {String(AMAZON_SLIDES.length).padStart(2, '0')}
                </span>
                <button
                  onClick={closeGallery}
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 font-mono text-xs font-bold transition-colors"
                >
                  ESC ✕
                </button>
              </div>
            </div>

            {/* Main Image Stage (Wheel & Swipe Enabled) */}
            <div
              onWheel={handleGalleryWheel}
              onTouchStart={(e) => {
                if (e.touches[0]) {
                  touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                }
              }}
              onTouchEnd={(e) => {
                if (!e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - touchStart.current.x;
                const dy = e.changedTouches[0].clientY - touchStart.current.y;
                if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                  stepGallery(dx < 0 ? 1 : -1);
                }
              }}
              className="relative flex-1 min-h-[260px] sm:min-h-[420px] bg-[#050506] flex items-center justify-center overflow-hidden select-none p-3 sm:p-6"
            >
              <button
                onClick={() => stepGallery(-1)}
                aria-label="Previous screenshot"
                className="absolute left-3 sm:left-5 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-amber-500 text-white hover:text-zinc-950 border border-white/15 flex items-center justify-center transition-all shadow-lg"
              >
                ←
              </button>

              <div ref={gallerySlideRef} className="w-full h-full flex items-center justify-center">
                <img
                  src={currentSlide.src}
                  alt={currentSlide.title}
                  className="max-h-[54vh] w-auto max-w-full rounded-2xl border border-white/10 shadow-2xl object-contain"
                />
              </div>

              <button
                onClick={() => stepGallery(1)}
                aria-label="Next screenshot"
                className="absolute right-3 sm:right-5 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-amber-500 text-white hover:text-zinc-950 border border-white/15 flex items-center justify-center transition-all shadow-lg"
              >
                →
              </button>
            </div>

            {/* Caption & Thumbnail Strip */}
            <div className="px-5 sm:px-7 py-4 border-t border-white/10 bg-[#08080A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div ref={galleryCaptionRef} className="max-w-xl">
                <h5 className="text-sm sm:text-base font-bold text-amber-400">{currentSlide.title}</h5>
                <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">{currentSlide.desc}</p>
              </div>

              <div className="flex items-center gap-2.5 overflow-x-auto py-1">
                {AMAZON_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    onClick={() => goToSlide(idx)}
                    className={`group relative shrink-0 w-20 h-12 sm:w-24 sm:h-14 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      idx === slideIdx
                        ? 'border-amber-400 scale-105 shadow-[0_0_16px_rgba(245,158,11,0.45)]'
                        : 'border-white/10 opacity-50 hover:opacity-90'
                    }`}
                  >
                    <img src={slide.src} alt={slide.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CV MODAL (Mobile-Friendly Sticky Close Bar & Tap-Outside) */}
      {cvOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setCvOpen(false);
          }}
          className="fixed inset-0 z-[95] flex items-start sm:items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto"
        >
          <div
            id="cv-printable"
            className="relative w-full max-w-3xl bg-[#0D0D0F] border border-white/15 rounded-2xl text-zinc-200 shadow-2xl my-2 sm:my-8 overflow-hidden"
          >
            <div className="no-print sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-4 bg-[#0D0D0F]/95 backdrop-blur-md border-b border-white/10">
              <span className="font-mono text-[11px] sm:text-xs text-amber-400 uppercase tracking-widest truncate pr-2">
                Curriculum Vitae — Alejandro Tay
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs transition-colors"
                >
                  Print / PDF
                </button>
                <button
                  onClick={() => setCvOpen(false)}
                  aria-label="Close CV"
                  className="w-9 h-9 rounded-lg bg-white/15 hover:bg-amber-500 hover:text-zinc-950 text-white font-mono text-sm font-bold flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-10 space-y-6 text-sm">
              <div className="border-b border-white/10 pb-4">
                <h2 className="text-2xl font-extrabold text-white">Alejandro Gabriel Tay Márquez</h2>
                <p className="text-xs font-mono text-zinc-400 mt-1">
                  Potsdam / Berlin, Germany | +49 176 84527281 | alejandroatmbrit@gmail.com
                </p>
                <p className="text-xs font-mono text-amber-400 mt-1">
                  linkedin.com/in/alejandrotaymarquez | github.com/tayyyyz | tay-portfolio.vercel.app
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-1.5">
                  Professional Summary
                </h3>
                <p className="text-zinc-300 text-xs leading-relaxed">
                  Software Engineering student at Gisma University of Applied Sciences (B.Sc., expected June 2028),
                  building full-stack web applications with React, FastAPI, Python, Java, and MySQL. Developed a
                  quantitative risk-monitoring application (Value at Risk, Monte Carlo simulations, stress testing) with
                  a React/Vite frontend and a Python backend. Seeking a software engineering internship or
                  working-student (Werkstudent) role in Germany.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">Education</h3>
                  <p className="font-bold text-white text-xs">
                    Gisma University of Applied Sciences (Sep 2024 – Jun 2028)
                  </p>
                  <p className="text-xs text-zinc-400 mb-2">
                    B.Sc. Software Engineering — Potsdam/Berlin (Databases, MySQL, Java, Python, C++)
                  </p>
                  <p className="font-bold text-white text-xs">Peruvian University of Applied Sciences (2023)</p>
                  <p className="text-xs text-zinc-400">Software Engineering (GPA 16.9/20 • ~2.3 German scale)</p>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                    Languages &amp; Certifications
                  </h3>
                  <p className="text-xs text-zinc-300">
                    <strong className="text-white">Languages:</strong> Spanish (Native), English (B2 — Cambridge First),
                    German (A2)
                  </p>
                  <p className="text-xs text-zinc-300 mt-1.5">
                    <strong className="text-white">Certifications:</strong> Cambridge B2 First (2024), Microsoft Excel
                    Advanced (2023)
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">Key Projects</h3>
                <ul className="space-y-2 text-xs text-zinc-300">
                  <li>
                    <strong className="text-white">Risk Monitor (github.com/tayyyyz/risk-monitor):</strong> Full-stack
                    quantitative risk analysis with React, Vite, FastAPI, VaR, CVaR, Monte Carlo &amp; stress testing.
                  </li>
                  <li>
                    <strong className="text-white">Ecobyte (In Active Development):</strong> Circular economy web app
                    locating nearby clothing donation drop-offs, recycling centers, and second-hand shops.
                  </li>
                  <li>
                    <strong className="text-white">
                      The Defenders of the Amazon (github.com/tayyyyz/Mathematical-Game):
                    </strong>{' '}
                    Two-player C++ math game with coin-collection mechanics.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  Work &amp; Volunteer Experience
                </h3>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  <li>
                    <strong className="text-white">
                      Kitchen Team Member — Grindhouse Burgers (05.2025 – Present, Germany):
                    </strong>{' '}
                    High-volume kitchen operations, teamwork under pressure, strict hygiene &amp; time discipline.
                  </li>
                  <li>
                    <strong className="text-white">
                      Event Coordinator Volunteer — Gisma &amp; GGG (Berlin, Nov 2025):
                    </strong>{' '}
                    Venue logistics, participant engagement, and event communications.
                  </li>
                  <li>
                    <strong className="text-white">
                      Digital Volunteer — Liga contra el Cáncer (2023) &amp; Animal Caretaker — KP Verein (2023)
                    </strong>
                  </li>
                </ul>
              </div>

              <div className="no-print pt-2 sm:hidden">
                <button
                  onClick={() => setCvOpen(false)}
                  className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold uppercase tracking-wider"
                >
                  Cerrar CV ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GISMA CERTIFICATE MODAL */}
      {certOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setCertOpen(false);
          }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-xl bg-white text-zinc-900 rounded-xl p-8 sm:p-10 shadow-2xl border-4 border-[#C4D600]">
            <button
              onClick={() => setCertOpen(false)}
              className="absolute top-4 right-4 px-3 py-1 rounded-md bg-zinc-900 text-white text-xs font-mono hover:bg-amber-500 hover:text-black transition-colors"
            >
              CLOSE ✕
            </button>

            <div className="flex items-center justify-between border-b-2 border-[#C4D600] pb-4 mb-6">
              <div>
                <p className="font-extrabold text-sm tracking-tight text-[#1E293B]">Gisma University</p>
                <p className="text-xs text-zinc-500">of Applied Sciences</p>
              </div>
              <div className="font-extrabold text-xl tracking-tighter text-[#0F294A]">GGG</div>
            </div>

            <div className="text-center my-6">
              <h3 className="text-3xl font-extrabold tracking-widest text-[#C4D600]">CERTIFICATE</h3>
              <p className="text-sm font-semibold tracking-[0.25em] text-[#1E293B] mt-1">OF EXPERIENCE</p>
              <p className="text-xs text-zinc-500 mt-5">This Certificate is Presented To :</p>
              <p className="text-xl font-bold text-[#0F294A] mt-2 pb-3 border-b border-[#C4D600]">
                Alejandro Gabriel Tay Marquez
              </p>
            </div>

            <div className="text-xs text-zinc-700 leading-relaxed space-y-3">
              <p>
                for excellent support at the <strong>GGG Summer Career Fair on 06.11.25</strong> at the Gisma Berlin
                campus as an <strong>Event Coordinator Volunteer</strong>. Your responsibilities included:
              </p>
              <ul className="list-disc pl-5 space-y-1 font-medium text-zinc-800">
                <li>Coordination of venue logistics</li>
                <li>Ensuring participant engagement and satisfaction</li>
                <li>Overseeing event promotion and communications</li>
              </ul>
              <p>
                Your tireless efforts and enthusiasm were instrumental in the success of this event, leaving a lasting
                positive impact on our community.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8 pt-4 border-t border-zinc-200 text-center">
              <div>
                <p className="font-serif italic text-sm text-zinc-800">Nigina Tawakalsada</p>
                <p className="text-[10px] font-bold tracking-wider uppercase text-zinc-900 mt-1">NIGINA TAWAKALSADA</p>
                <p className="text-[9px] text-zinc-500 uppercase">Managing Director</p>
              </div>
              <div>
                <p className="font-serif italic text-sm text-zinc-800">Eloise Capet</p>
                <p className="text-[10px] font-bold tracking-wider uppercase text-zinc-900 mt-1">ELOISE CAPET</p>
                <p className="text-[9px] text-zinc-500 uppercase">Head of Career Centre</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);