import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  Mail, ExternalLink, MessageCircle, X, Send,
  Download, Terminal, Monitor as MonitorIcon, Server,
  Gamepad2, Coffee, ChevronRight,
} from 'lucide-react';

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);
const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

/* =============================================================
   CONTENT DATA
   ============================================================= */

const PROJECTS = [
  {
    id: 1,
    title: 'Sample Backend API',
    category: 'Backend',
    description: 'A RESTful API service handling auth, persistence, and real-time updates. Replace with your real project.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL'],
    github: '#',
  },
  {
    id: 2,
    title: 'Sample Web App',
    category: 'Web',
    description: 'Full-stack web application with modern patterns and state management.',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: '#',
  },
  {
    id: 3,
    title: 'Sample CLI Tool',
    category: 'Tools',
    description: 'Command-line utility for automating repetitive workflows.',
    tech: ['Python', 'Click', 'Docker'],
    github: '#',
  },
  {
    id: 4,
    title: 'Sample Algorithm Library',
    category: 'Backend',
    description: 'Pathfinding & graph algorithms with visualization. A learning exercise turned reusable library.',
    tech: ['C++', 'CMake'],
    github: '#',
  },
];

const FILTERS = ['All', 'Backend', 'Web', 'Tools'];

const SKILLS = {
  Languages: [
    { name: 'C++', level: 80 },
    { name: 'Java', level: 75 },
    { name: 'Python', level: 70 },
  ],
  'Frameworks': [
    { name: 'React', level: 60 },
    { name: 'Node.js', level: 55 },
    { name: 'Spring Boot', level: 50 },
  ],
  Tools: [
    { name: 'Git', level: 85 },
    { name: 'Docker', level: 45 },
    { name: 'Linux', level: 70 },
  ],
};

const INTERACTIVES = [
  { kind: 'about',    label: 'monitor →', screen: { x: '50%', y: '38%' }, icon: MonitorIcon, title: 'Monitor', desc: 'About & Resume' },
  { kind: 'projects', label: 'server →',  screen: { x: '18%', y: '48%' }, icon: Server,      title: 'Server rack', desc: 'Projects' },
  { kind: 'game',     label: 'cube →',    screen: { x: '76%', y: '24%' }, icon: Gamepad2,    title: 'Terminal cube', desc: 'Snake game' },
  { kind: 'contact',  label: 'mug →',     screen: { x: '68%', y: '65%' }, icon: Coffee,      title: 'Coffee mug', desc: 'Contact' },
];

/* =============================================================
   MAIN COMPONENT
   ============================================================= */

export default function Portfolio() {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'intro' | 'experience'
  const [modal, setModal] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'bot', text: "Hi, I'm Calos's AI assistant. Ask me anything about his work or skills." },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [filter, setFilter] = useState('All');

  const mountRef = useRef(null);
  const threeRef = useRef({});

  /* ---------- loading → intro (auto) ---------- */
  useEffect(() => {
    if (phase === 'loading') {
      const t = setTimeout(() => setPhase('intro'), 2200);
      return () => clearTimeout(t);
    }
  }, [phase]);

  /* ---------- Three.js scene ---------- */
  useEffect(() => {
    if (phase !== 'experience' || !mountRef.current) return;

    const mount = mountRef.current;
    const w = mount.clientWidth;
    const h = mount.clientHeight;

    // ----- scene + camera + renderer -----
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050810, 8, 22);

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 4.2, 7.5);
    camera.lookAt(0, 1.2, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      // WebGL unavailable (headless browsers, old GPUs, certain iOS contexts)
      console.warn('THREE.js: WebGL not available, skipping 3D scene.', e.message);
      return;
    }
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050810, 1);
    mount.appendChild(renderer.domElement);

    // ----- lights (boosted for visibility) -----
    scene.add(new THREE.AmbientLight(0x8899bb, 0.8));

    const keyLight = new THREE.DirectionalLight(0xffd0a0, 1.4);
    keyLight.position.set(3, 6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6699cc, 0.8);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const frontLight = new THREE.DirectionalLight(0xffffff, 0.5);
    frontLight.position.set(0, 3, 8);
    scene.add(frontLight);

    const monitorGlow = new THREE.PointLight(0xff9c41, 2.0, 8);
    monitorGlow.position.set(0, 2.2, -0.5);
    scene.add(monitorGlow);

    const serverGlow = new THREE.PointLight(0x4ade80, 1.2, 5);
    serverGlow.position.set(-2.3, 1.5, -0.8);
    scene.add(serverGlow);

    // ----- floor grid -----
    const grid = new THREE.GridHelper(30, 30, 0x1a3a5a, 0x0d1a2a);
    grid.position.y = -0.51;
    scene.add(grid);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.MeshStandardMaterial({ color: 0x080c14, roughness: 1 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.5;
    scene.add(floor);

    // ----- desk -----
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x2e2820, roughness: 0.7, metalness: 0.2 });
    const desk = new THREE.Mesh(new THREE.BoxGeometry(6, 0.15, 2.6), deskMat);
    desk.position.set(0, 0, 0);
    scene.add(desk);

    // desk edge glow
    const deskEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(desk.geometry),
      new THREE.LineBasicMaterial({ color: 0xff9c41, transparent: true, opacity: 0.25 })
    );
    desk.add(deskEdges);

    // desk legs
    const legMat = new THREE.MeshStandardMaterial({ color: 0x0a0810, roughness: 0.8 });
    [[-2.8, -1.1], [2.8, -1.1], [-2.8, 1.1], [2.8, 1.1]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.4, 0.15), legMat);
      leg.position.set(x, -0.7, z);
      scene.add(leg);
    });

    // ----- monitor -----
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(0, 1.2, -0.7);
    monitorGroup.userData = { kind: 'about', hoverable: true };

    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 1.8, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x1c1c1c, roughness: 0.5, metalness: 0.6 })
    );
    bezel.userData = { kind: 'about' };
    monitorGroup.add(bezel);

    // screen (canvas texture with code)
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 512;
    screenCanvas.height = 320;
    const sctx = screenCanvas.getContext('2d');
    const drawScreen = (offset = 0) => {
      sctx.fillStyle = '#0a0a0a';
      sctx.fillRect(0, 0, 512, 320);
      sctx.font = '14px monospace';
      const lines = [
        '$ whoami',
        'calos@workstation',
        '$ cat about.txt',
        '> software engineer',
        '> backend developer',
        '> based in [location]',
        '',
        '$ status --check',
        '✓ available for work',
        '✓ open to opportunities',
        '',
        '$ ls projects/',
        '  api-service/',
        '  data-pipeline/',
        '  cli-tools/',
        '',
        '$ _',
      ];
      lines.forEach((line, i) => {
        const y = ((i * 18 + 24 + offset) % 320 + 320) % 320;
        sctx.fillStyle = line.startsWith('$') ? '#ff9c41' : line.startsWith('>') || line.startsWith('✓') ? '#4ade80' : '#888';
        sctx.fillText(line, 18, y);
      });
    };
    drawScreen();
    const screenTex = new THREE.CanvasTexture(screenCanvas);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.78, 1.58),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    screen.position.z = 0.07;
    screen.userData = { kind: 'about' };
    monitorGroup.add(screen);

    // monitor stand
    const stand = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.5, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x0a0a0a, metalness: 0.6 })
    );
    stand.position.set(0, -1.1, 0);
    monitorGroup.add(stand);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.05, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x0a0a0a, metalness: 0.6 })
    );
    base.position.set(0, -1.35, 0);
    monitorGroup.add(base);

    scene.add(monitorGroup);

    // ----- keyboard -----
    const keyboard = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.08, 0.55),
      new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 })
    );
    keyboard.position.set(0, 0.12, 0.55);
    scene.add(keyboard);

    // tiny key bumps
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 14; j++) {
        const key = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.04, 0.08),
          new THREE.MeshStandardMaterial({ color: 0x1a1a1a, emissive: 0xff9c41, emissiveIntensity: 0.08 })
        );
        key.position.set(-0.78 + j * 0.12, 0.18, 0.4 + i * 0.08);
        scene.add(key);
      }
    }

    // ----- server rack (LEFT, replaces globe) -----
    const serverGroup = new THREE.Group();
    serverGroup.position.set(-2.3, 0.9, -0.4);
    serverGroup.userData = { kind: 'projects' };

    const serverBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.8, 0.7),
      new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.5, metalness: 0.7 })
    );
    serverBody.userData = { kind: 'projects' };
    serverGroup.add(serverBody);

    // edge glow
    serverGroup.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(serverBody.geometry),
      new THREE.LineBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.35 })
    ));

    // LED strips - 4 rows of 4 lights
    const leds = [];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const isAmber = (row + col) % 3 === 0;
        const led = new THREE.Mesh(
          new THREE.SphereGeometry(0.04, 8, 8),
          new THREE.MeshBasicMaterial({ color: isAmber ? 0xff9c41 : 0x4ade80, transparent: true })
        );
        led.position.set(-0.3 + col * 0.2, 0.55 - row * 0.3, 0.36);
        led.userData = { kind: 'projects', baseY: 0.55 - row * 0.3, phase: Math.random() * Math.PI * 2 };
        leds.push(led);
        serverGroup.add(led);
      }
    }

    // horizontal divider lines
    for (let i = 0; i < 4; i++) {
      const divider = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.02, 0.71),
        new THREE.MeshStandardMaterial({ color: 0x0a0a0a })
      );
      divider.position.y = 0.7 - i * 0.3;
      serverGroup.add(divider);
    }

    scene.add(serverGroup);

    // ----- terminal cube (RIGHT-back, replaces tic-tac-toe) -----
    const cubeGroup = new THREE.Group();
    cubeGroup.position.set(2.1, 1.7, -0.4);
    cubeGroup.userData = { kind: 'game' };

    const cubeCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.7, 0.7),
      new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        emissive: 0xff9c41,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.85,
      })
    );
    cubeCore.userData = { kind: 'game' };
    cubeGroup.add(cubeCore);

    // wireframe overlay
    const cubeWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(cubeCore.geometry),
      new THREE.LineBasicMaterial({ color: 0xff9c41 })
    );
    cubeGroup.add(cubeWire);

    // inner cube
    const cubeInner = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.35, 0.35),
      new THREE.MeshBasicMaterial({ color: 0xff9c41, wireframe: true })
    );
    cubeGroup.add(cubeInner);

    scene.add(cubeGroup);

    // ----- coffee mug (right) -----
    const mugGroup = new THREE.Group();
    mugGroup.position.set(1.7, 0.4, 0.5);
    mugGroup.userData = { kind: 'contact' };

    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.2, 0.45, 24),
      new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.4 })
    );
    mug.userData = { kind: 'contact' };
    mugGroup.add(mug);

    // mug handle (using torus)
    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.13, 0.025, 8, 16, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.4 })
    );
    handle.rotation.y = Math.PI / 2;
    handle.position.set(0.22, 0, 0);
    mugGroup.add(handle);

    // steam (animated)
    const steamParticles = [];
    for (let i = 0; i < 6; i++) {
      const s = new THREE.Mesh(
        new THREE.SphereGeometry(0.05, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.15 })
      );
      s.position.set((Math.random() - 0.5) * 0.15, 0.3 + i * 0.1, (Math.random() - 0.5) * 0.15);
      s.userData = { baseY: s.position.y, phase: Math.random() * Math.PI * 2 };
      steamParticles.push(s);
      mugGroup.add(s);
    }

    scene.add(mugGroup);

    // ----- mouse/touch tracking for parallax + raycaster -----
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(0, 0);
    const targetCam = new THREE.Vector2(0, 0);

    const onMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.set(x, y);
      targetCam.set(x * 0.4, y * 0.2);
    };

    const onClick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.set(x, y);
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(scene.children, true);
      for (const h of hits) {
        let obj = h.object;
        while (obj) {
          if (obj.userData && obj.userData.kind) {
            setModal(obj.userData.kind);
            return;
          }
          obj = obj.parent;
        }
      }
    };

    renderer.domElement.addEventListener('mousemove', onMove);
    renderer.domElement.addEventListener('click', onClick);

    // ----- animation loop -----
    let frameId;
    let t = 0;
    let screenOffset = 0;
    const baseCam = new THREE.Vector3(0, 4.2, 7.5);

    const animate = () => {
      t += 0.016;
      frameId = requestAnimationFrame(animate);

      // parallax camera
      camera.position.x = baseCam.x + targetCam.x * 0.6;
      camera.position.y = baseCam.y + targetCam.y * 0.3;
      camera.lookAt(0, 1.2, 0);

      // rotate cube
      cubeGroup.rotation.y += 0.008;
      cubeGroup.rotation.x = Math.sin(t * 0.5) * 0.1;
      cubeGroup.position.y = 1.7 + Math.sin(t * 1.2) * 0.08;
      cubeInner.rotation.y -= 0.02;
      cubeInner.rotation.x += 0.015;

      // blink LEDs
      leds.forEach((led) => {
        led.material.opacity = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + led.userData.phase));
      });

      // steam
      steamParticles.forEach((s) => {
        s.position.y = s.userData.baseY + Math.sin(t * 1.5 + s.userData.phase) * 0.15 + (t * 0.05) % 0.4;
        s.material.opacity = Math.max(0, 0.2 - (s.position.y - s.userData.baseY) * 0.4);
      });

      // scroll screen text
      screenOffset = (screenOffset - 0.3) % 320;
      drawScreen(screenOffset);
      screenTex.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    // ----- resize -----
    const onResize = () => {
      if (!mount) return;
      const W = mount.clientWidth;
      const H = mount.clientHeight;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H);
    };
    window.addEventListener('resize', onResize);

    threeRef.current = { scene, camera, renderer };

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('mousemove', onMove);
      renderer.domElement.removeEventListener('click', onClick);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
      screenTex.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    };
  }, [phase]);

  /* ---------- chatbot ---------- */
  const sendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text: chatInput },
      { role: 'bot', text: '[Connect the Claude API to enable real responses]' },
    ]);
    setChatInput('');
  };

  return (
    <>
      <style>{styles}</style>
      <div className="root">

        {/* ============ LOADER ============ */}
        {phase === 'loading' && (
          <div className="loader">
            <div className="loader-box">
              <div className="loader-bar"><div className="loader-bar-fill" /></div>
              <p className="loader-text mono">INITIALIZING WORKSTATION</p>
              <p className="loader-sub mono">// loading geometry · binding shaders · warming console</p>
            </div>
          </div>
        )}

        {/* ============ INTRO CARD ============ */}
        {phase === 'intro' && (
          <div className="intro-bg">
            <div className="intro-card">
              <div className="eyebrow">
                <span className="dot" />
                <span className="mono">INTERACTIVE PORTFOLIO</span>
              </div>
              <h1 className="intro-title mono">
                Hi, I'm <span className="accent">Calos Lucero</span>
              </h1>
              <p className="intro-sub">
                This isn't a typical portfolio — it's a workstation you can explore. Click the monitor, server rack, coffee mug, or floating cube to navigate. Best viewed on desktop.
              </p>
              <button className="primary-btn" onClick={() => setPhase('experience')}>
                <span>Start session</span>
                <ChevronRight size={18} />
              </button>
              <div className="feature-grid">
                {INTERACTIVES.map((it) => (
                  <div key={it.kind} className="feature-card">
                    <it.icon size={18} style={{ color: 'var(--accent)' }} />
                    <div>
                      <strong>{it.title}</strong>
                      <span>{it.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============ 3D EXPERIENCE ============ */}
        {phase === 'experience' && (
          <>
            <div ref={mountRef} className="scene-mount" />

            <div className="hud">
              <div className="hud-top">
                <div className="brand-chip mono">
                  <Terminal size={14} style={{ color: 'var(--accent)' }} />
                  calos@workstation:~$
                </div>
                <button className="glass-btn mono" onClick={() => { setPhase('intro'); setChatOpen(false); }}>Restart</button>
              </div>

              {/* Hotspot buttons — positioned over each 3D object */}
              {INTERACTIVES.map((it) => (
                <button
                  key={it.kind}
                  className="hotspot mono"
                  style={{ left: it.screen.x, top: it.screen.y }}
                  onClick={() => setModal(it.kind)}
                >
                  <it.icon size={14} />
                  {it.label}
                </button>
              ))}

              <div className="hud-hint mono">// click an object or label to explore</div>
            </div>
          </>
        )}

        {/* ============ MODALS ============ */}
        {modal === 'about' && <AboutModal onClose={() => setModal(null)} />}
        {modal === 'projects' && (
          <ProjectsModal onClose={() => setModal(null)} filter={filter} setFilter={setFilter} />
        )}
        {modal === 'game' && <SnakeModal onClose={() => setModal(null)} />}
        {modal === 'contact' && <ContactModal onClose={() => setModal(null)} />}

        {/* ============ CHATBOT ============ */}
        {!chatOpen && phase === 'experience' && (
          <button className="chat-fab" onClick={() => setChatOpen(true)} aria-label="Open chat">
            <MessageCircle size={22} />
          </button>
        )}
        {chatOpen && (
          <div className="chat-panel">
            <div className="chat-header">
              <div>
                <p className="mono chat-title">Ask about Calos</p>
                <p className="mono chat-sub">powered by AI</p>
              </div>
              <button className="icon-btn" onClick={() => setChatOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="chat-messages">
              {chatMessages.map((m, i) => (
                <div key={i} className={`msg ${m.role === 'bot' ? 'msg-bot' : 'msg-user'}`}>{m.text}</div>
              ))}
            </div>
            <form onSubmit={sendChat} className="chat-form">
              <input
                className="chat-input"
                placeholder="Type a question..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button type="submit" className="primary-btn small" aria-label="Send">
                <Send size={14} />
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}

/* =============================================================
   MODAL COMPONENTS
   ============================================================= */

function ModalShell({ title, subtitle, onClose, children }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top">
          <div>
            <strong className="mono">{title}</strong>
            <span className="mono modal-sub">{subtitle}</span>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function AboutModal({ onClose }) {
  return (
    <ModalShell title="// MONITOR" subtitle="cat about.md" onClose={onClose}>
      <p className="mono section-num">// 01</p>
      <h2 className="modal-h">About</h2>
      <div className="about-grid">
        <div className="photo-placeholder mono">[your photo]</div>
        <div>
          <p className="body-text">
            [Paragraph 1 — write a short intro about yourself: who you are, where you're studying or based, and what kind of problems you like to solve.]
          </p>
          <p className="body-text dim">
            What drives me is the passion to learn and create new innovations.
          </p>
          <div className="social-row">
            <a className="social-icon" href="https://github.com/CalosJ" aria-label="GitHub"><GithubIcon size={16} /></a>
            <a className="social-icon" href="https://www.linkedin.com/in/calos-lucero-b25a71264" aria-label="LinkedIn"><LinkedinIcon size={16} /></a>
            <a className="social-icon" href="https://www.instagram.com/2.calos.1/" aria-label="Instagram"><InstagramIcon size={16} /></a>
            <a className="social-icon" href="mailto:cjoellucero@gmail.com" aria-label="Email"><Mail size={16} /></a>
            <a className="btn-line mono" href="/resume.pdf" download>
              <Download size={14} /> resume.pdf
            </a>
          </div>
        </div>
      </div>

      <h3 className="modal-h3 mono">// skills</h3>
      <div className="skills-grid">
        {Object.entries(SKILLS).map(([cat, items]) => (
          <div key={cat}>
            <p className="mono skill-cat">{cat}</p>
            {items.map((s, i) => (
              <div key={s.name} className="skill-row">
                <div className="skill-label">
                  <span className="mono">{s.name}</span>
                  <span className="mono dim-text">{s.level}%</span>
                </div>
                <div className="skill-track">
                  <div className="skill-fill" style={{ width: `${s.level}%`, animationDelay: `${i * 0.08}s` }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </ModalShell>
  );
}

function ProjectsModal({ onClose, filter, setFilter }) {
  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  return (
    <ModalShell title="// SERVER" subtitle="ls projects/" onClose={onClose}>
      <p className="mono section-num">// 02</p>
      <h2 className="modal-h">Projects</h2>
      <div className="filter-row">
        {FILTERS.map((f) => (
          <button key={f} className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {filtered.map((p) => (
          <article key={p.id} className="project-card">
            <div className="project-card-top">
              <span className="mono project-cat">{p.category.toUpperCase()}</span>
              <a href={p.github} className="social-icon small" aria-label="GitHub"><GithubIcon size={13} /></a>
            </div>
            <h3 className="mono project-title">{p.title}</h3>
            <p className="project-desc">{p.description}</p>
            <div className="tech-row">
              {p.tech.map((t) => <span key={t} className="tech-tag mono">{t}</span>)}
            </div>
            <a href={p.github} className="mono project-link">
              View project <ExternalLink size={12} />
            </a>
          </article>
        ))}
      </div>
    </ModalShell>
  );
}

function ContactModal({ onClose }) {
  return (
    <ModalShell title="// COFFEE" subtitle="echo $contact" onClose={onClose}>
      <p className="mono section-num">// 04</p>
      <h2 className="modal-h">Get in touch</h2>
      <p className="body-text dim">Open to opportunities, collaborations, or just a good conversation.</p>
      <div className="contact-grid">
        <div>
          <div className="contact-item">
            <p className="label mono">Email</p>
            <a href="mailto:cjoellucero@gmail.com" className="mono contact-val">cjoellucero@gmail.com</a>
          </div>
          <div className="contact-item">
            <p className="label mono">GitHub</p>
            <a href="https://github.com/CalosJ" className="mono contact-val">github.com/CalosJ</a>
          </div>
          <div className="contact-item">
            <p className="label mono">LinkedIn</p>
            <a href="https://www.linkedin.com/in/calos-lucero-b25a71264" className="mono contact-val">linkedin.com/in/calos-lucero</a>
          </div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); alert('Wire up to Formspree or your own API.'); }}>
          <label className="label mono">Name</label>
          <input className="input" type="text" />
          <label className="label mono">Email</label>
          <input className="input" type="email" />
          <label className="label mono">Message</label>
          <textarea className="textarea" rows={3} />
          <button className="primary-btn" type="submit">
            <span>Send message</span>
            <Send size={14} />
          </button>
        </form>
      </div>
    </ModalShell>
  );
}

/* =============================================================
   SNAKE GAME MODAL
   ============================================================= */

const GRID = 16;
const START_SNAKE = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];

function SnakeModal({ onClose }) {
  const [snake, setSnake] = useState(START_SNAKE);
  const [dir, setDir] = useState({ x: 1, y: 0 });
  const [food, setFood] = useState({ x: 12, y: 8 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [running, setRunning] = useState(false);
  const dirRef = useRef(dir);
  dirRef.current = dir;
  const foodRef = useRef(food);
  foodRef.current = food;

  const reset = () => {
    setSnake(START_SNAKE);
    setDir({ x: 1, y: 0 });
    dirRef.current = { x: 1, y: 0 };
    const startFood = { x: 12, y: 8 };
    setFood(startFood);
    foodRef.current = startFood;
    setScore(0);
    setGameOver(false);
    setRunning(true);
  };

  useEffect(() => {
    if (!running || gameOver) return;
    const id = setInterval(() => {
      setSnake((prev) => {
        const head = { x: prev[0].x + dirRef.current.x, y: prev[0].y + dirRef.current.y };
        if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID) {
          setGameOver(true);
          return prev;
        }
        if (prev.some((s) => s.x === head.x && s.y === head.y)) {
          setGameOver(true);
          return prev;
        }
        const next = [head, ...prev];
        const curFood = foodRef.current;
        if (head.x === curFood.x && head.y === curFood.y) {
          setScore((s) => s + 1);
          const open = [];
          for (let y = 0; y < GRID; y++) {
            for (let x = 0; x < GRID; x++) {
              if (!next.some((s) => s.x === x && s.y === y)) open.push({ x, y });
            }
          }
          if (open.length === 0) {
            setGameOver(true);
          } else {
            const nf = open[Math.floor(Math.random() * open.length)];
            setFood(nf);
            foodRef.current = nf;
          }
        } else {
          next.pop();
        }
        return next;
      });
    }, 140);
    return () => clearInterval(id);
  }, [running, gameOver]);

  useEffect(() => {
    const onKey = (e) => {
      const k = e.key;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) e.preventDefault();
      const d = dirRef.current;
      if ((k === 'ArrowUp' || k === 'w') && d.y !== 1) setDir({ x: 0, y: -1 });
      else if ((k === 'ArrowDown' || k === 's') && d.y !== -1) setDir({ x: 0, y: 1 });
      else if ((k === 'ArrowLeft' || k === 'a') && d.x !== 1) setDir({ x: -1, y: 0 });
      else if ((k === 'ArrowRight' || k === 'd') && d.x !== -1) setDir({ x: 1, y: 0 });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const setDirSafe = (nx, ny) => {
    const d = dirRef.current;
    if (nx !== 0 && d.x === -nx) return;
    if (ny !== 0 && d.y === -ny) return;
    setDir({ x: nx, y: ny });
  };

  return (
    <ModalShell title="// CUBE" subtitle="run snake.sh" onClose={onClose}>
      <p className="mono section-num">// 03</p>
      <h2 className="modal-h">Snake</h2>
      <p className="body-text dim">Use arrow keys (or WASD). Touch users — buttons below.</p>

      <div className="snake-wrap">
        <div className="snake-meta mono">
          <span>SCORE <strong>{score}</strong></span>
          <span>STATE <strong>{gameOver ? 'GAME OVER' : running ? 'RUNNING' : 'IDLE'}</strong></span>
        </div>

        <div className="snake-board">
          {Array.from({ length: GRID * GRID }).map((_, i) => {
            const x = i % GRID;
            const y = Math.floor(i / GRID);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.some((s, idx) => idx > 0 && s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;
            return (
              <div
                key={i}
                className={`cell ${isHead ? 'head' : ''} ${isBody ? 'body' : ''} ${isFood ? 'food' : ''}`}
              />
            );
          })}
        </div>

        <div className="snake-controls">
          <div />
          <button className="chip" onClick={() => setDirSafe(0, -1)}>↑</button>
          <div />
          <button className="chip" onClick={() => setDirSafe(-1, 0)}>←</button>
          <button className="chip" onClick={() => setDirSafe(0, 1)}>↓</button>
          <button className="chip" onClick={() => setDirSafe(1, 0)}>→</button>
        </div>

        <button className="primary-btn small" onClick={reset}>
          {gameOver || !running ? 'Start' : 'Restart'}
        </button>
      </div>
    </ModalShell>
  );
}

/* =============================================================
   STYLES (single CSS string)
   ============================================================= */

const styles = `
:root {
  --bg: #050810;
  --surface: #0d1320;
  --surface-2: #141a28;
  --border: #1f2738;
  --border-light: #2d3650;
  --text: #ededed;
  --text-dim: #8892a8;
  --text-faint: #4a5266;
  --accent: #ff9c41;
  --accent-2: #4ade80;
  --accent-dim: rgba(255,156,65,0.12);
  --accent-glow: rgba(255,156,65,0.35);
}

* { box-sizing: border-box; }
.root { font-family: 'Sora', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; overflow: hidden; position: relative; }
.mono { font-family: 'JetBrains Mono', monospace; }
.accent { color: var(--accent); }
.dim, .dim-text { color: var(--text-dim); }

/* ===== LOADER ===== */
.loader { position: fixed; inset: 0; background: var(--bg); display: grid; place-items: center; z-index: 100; }
.loader-box { text-align: center; max-width: 320px; }
.loader-bar { width: 240px; height: 2px; background: var(--surface-2); margin: 0 auto 20px; overflow: hidden; border-radius: 2px; }
.loader-bar-fill { height: 100%; background: var(--accent); animation: loaderFill 2.2s ease-in-out forwards; }
@keyframes loaderFill { from { width: 0; } to { width: 100%; } }
.loader-text { font-size: 12px; letter-spacing: 2px; color: var(--text); margin: 0 0 4px; }
.loader-sub { font-size: 10px; color: var(--text-faint); margin: 0; }

/* ===== INTRO CARD ===== */
.intro-bg {
  position: fixed; inset: 0; z-index: 90;
  background:
    radial-gradient(circle at 50% 50%, rgba(255,156,65,0.06), transparent 60%),
    radial-gradient(circle at 20% 80%, rgba(74,222,128,0.04), transparent 50%),
    var(--bg);
  display: grid; place-items: center; padding: 24px;
  animation: fadeIn 0.4s ease-out;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.intro-card {
  max-width: 720px; width: 100%;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0));
  border: 1px solid var(--border);
  padding: 40px 36px;
  backdrop-filter: blur(20px);
  animation: introUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@keyframes introUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
.eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; color: var(--text-dim); letter-spacing: 1.5px; margin-bottom: 20px; }
.eyebrow .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent-2); box-shadow: 0 0 10px var(--accent-2); animation: pulse 2s ease-in-out infinite; }
@keyframes pulse { 50% { opacity: 0.4; } }
.intro-title { font-size: clamp(32px, 5vw, 48px); font-weight: 700; margin: 0 0 16px; letter-spacing: -0.03em; line-height: 1.05; }
.intro-sub { color: var(--text-dim); line-height: 1.7; margin: 0 0 32px; max-width: 540px; font-size: 15px; }
.feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-top: 32px; }
.feature-card { display: flex; align-items: flex-start; gap: 10px; padding: 14px; background: var(--surface); border: 1px solid var(--border); }
.feature-card strong { display: block; font-size: 13px; font-family: 'JetBrains Mono', monospace; margin-bottom: 2px; }
.feature-card span { font-size: 11px; color: var(--text-dim); }

/* ===== BUTTONS ===== */
.primary-btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 20px;
  background: var(--accent); color: #0a0a0a;
  border: 1px solid var(--accent);
  font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600;
  cursor: pointer; transition: all 0.2s;
  text-transform: lowercase; letter-spacing: 0.5px;
}
.primary-btn:hover { background: transparent; color: var(--accent); box-shadow: 0 0 24px var(--accent-glow); }
.primary-btn.small { padding: 8px 14px; font-size: 12px; }
.btn-line { display: inline-flex; align-items: center; gap: 6px; color: var(--text-dim); font-size: 12px; text-decoration: none; padding: 6px 0; border-bottom: 1px solid transparent; transition: 0.2s; }
.btn-line:hover { color: var(--accent); border-bottom-color: var(--accent); }
.icon-btn { background: none; border: none; color: var(--text-dim); cursor: pointer; padding: 4px; transition: 0.15s; }
.icon-btn:hover { color: var(--accent); }

/* ===== 3D SCENE ===== */
.scene-mount { position: fixed; inset: 0; z-index: 1; cursor: crosshair; }
.scene-mount canvas { display: block; width: 100% !important; height: 100% !important; }

/* hotspot labels */
.hotspot {
  position: absolute; transform: translate(-50%, -50%);
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 12px;
  background: rgba(5,8,16,0.7); backdrop-filter: blur(6px);
  border: 1px solid var(--accent); color: var(--accent);
  font-size: 11px; letter-spacing: 0.5px;
  cursor: pointer; pointer-events: auto;
  transition: all 0.15s;
  animation: hintBlink 2.5s ease-in-out infinite;
}
.hotspot:hover {
  background: var(--accent); color: #0a0a0a;
  animation: none; opacity: 1;
}

/* HUD */
.hud { position: fixed; inset: 0; pointer-events: none; z-index: 10; }
.hud-top { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; }
.brand-chip {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 8px 14px; background: rgba(13,19,32,0.6); backdrop-filter: blur(8px);
  border: 1px solid var(--border); font-size: 12px; pointer-events: auto;
}
.glass-btn {
  padding: 8px 14px; background: rgba(13,19,32,0.6); backdrop-filter: blur(8px);
  border: 1px solid var(--border); color: var(--text-dim);
  font-size: 12px; cursor: pointer; pointer-events: auto; transition: 0.15s;
  text-transform: lowercase; letter-spacing: 0.5px;
}
.glass-btn:hover { color: var(--accent); border-color: var(--accent); }
.hud-hint {
  position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%);
  font-size: 11px; color: var(--text-faint); letter-spacing: 1px;
  animation: hintBlink 2.5s ease-in-out infinite;
}
@keyframes hintBlink { 50% { opacity: 0.4; } }

/* ===== MODALS ===== */
.modal-backdrop {
  position: fixed; inset: 0; z-index: 80;
  background: rgba(5,8,16,0.78); backdrop-filter: blur(8px);
  display: grid; place-items: center; padding: 24px;
  animation: fadeIn 0.2s ease-out;
}
.modal-panel {
  max-width: 880px; width: 100%; max-height: 88vh;
  background: var(--surface); border: 1px solid var(--border);
  display: flex; flex-direction: column;
  animation: modalUp 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  overflow: hidden;
}
@keyframes modalUp { from { opacity: 0; transform: translateY(12px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
.modal-top {
  display: flex; justify-content: space-between; align-items: center;
  padding: 18px 24px; border-bottom: 1px solid var(--border);
}
.modal-top strong { font-size: 12px; letter-spacing: 1.5px; color: var(--accent); }
.modal-sub { display: block; font-size: 11px; color: var(--text-faint); margin-top: 2px; }
.modal-body { padding: 32px; overflow-y: auto; }
.section-num { font-size: 11px; color: var(--accent); letter-spacing: 1.5px; margin: 0 0 4px; }
.modal-h { font-family: 'JetBrains Mono', monospace; font-size: 32px; font-weight: 600; margin: 0 0 24px; letter-spacing: -0.02em; }
.modal-h3 { font-size: 11px; letter-spacing: 1.5px; color: var(--text-dim); text-transform: uppercase; margin: 32px 0 16px; }

/* about */
.about-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 32px; margin-bottom: 16px; }
.photo-placeholder { aspect-ratio: 1; background: var(--surface-2); border: 1px solid var(--border); display: grid; place-items: center; color: var(--text-faint); font-size: 11px; }
.body-text { font-size: 14px; line-height: 1.7; margin: 0 0 14px; }
.social-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 20px; }
.social-icon { width: 36px; height: 36px; border: 1px solid var(--border); display: grid; place-items: center; color: var(--text-dim); text-decoration: none; transition: 0.15s; }
.social-icon.small { width: 28px; height: 28px; }
.social-icon:hover { color: var(--accent); border-color: var(--accent); }
.skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 32px; }
.skill-cat { font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--text-dim); margin: 0 0 16px; }
.skill-row { margin-bottom: 14px; }
.skill-label { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 6px; }
.skill-track { height: 3px; background: var(--surface-2); border-radius: 2px; overflow: hidden; }
.skill-fill { height: 100%; background: var(--accent); transform-origin: left; transform: scaleX(0); animation: grow 0.8s cubic-bezier(0.2,0.8,0.2,1) forwards; }
@keyframes grow { to { transform: scaleX(1); } }

/* projects */
.filter-row { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }
.chip { padding: 6px 14px; background: transparent; border: 1px solid var(--border); color: var(--text-dim); font-family: 'JetBrains Mono', monospace; font-size: 12px; cursor: pointer; transition: 0.15s; }
.chip:hover { color: var(--text); border-color: var(--border-light); }
.chip.active { background: var(--accent-dim); color: var(--accent); border-color: var(--accent); }
.project-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }
.project-card { background: var(--surface-2); border: 1px solid var(--border); padding: 22px; transition: 0.2s; cursor: pointer; display: flex; flex-direction: column; }
.project-card:hover { border-color: var(--accent); transform: translateY(-2px); }
.project-card-top { display: flex; justify-content: space-between; margin-bottom: 14px; }
.project-cat { font-size: 10px; color: var(--accent); letter-spacing: 1.5px; }
.project-title { font-size: 17px; font-weight: 600; margin: 0 0 10px; }
.project-desc { font-size: 13px; color: var(--text-dim); line-height: 1.6; margin: 0 0 16px; flex: 1; }
.tech-row { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 14px; }
.tech-tag { font-size: 10px; padding: 3px 7px; background: var(--surface); color: var(--text-dim); border: 1px solid var(--border); }
.project-link { font-size: 12px; color: var(--accent); text-decoration: none; display: inline-flex; align-items: center; gap: 4px; }

/* contact */
.contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 32px; }
.contact-item { margin-bottom: 20px; }
.contact-val { font-size: 14px; color: var(--text); text-decoration: none; display: block; }
.contact-val:hover { color: var(--accent); }
.label { font-size: 10px; color: var(--text-dim); text-transform: uppercase; letter-spacing: 1.5px; margin: 0 0 6px; display: block; }
.input, .textarea {
  width: 100%; background: var(--surface-2); border: 1px solid var(--border);
  color: var(--text); padding: 10px 12px; font-family: 'Sora', sans-serif; font-size: 13px;
  outline: none; transition: 0.15s; margin-bottom: 14px;
}
.input:focus, .textarea:focus { border-color: var(--accent); }
.textarea { font-family: 'JetBrains Mono', monospace; }

/* ===== SNAKE ===== */
.snake-wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; margin-top: 8px; }
.snake-meta { display: flex; gap: 32px; font-size: 12px; color: var(--text-dim); }
.snake-meta strong { color: var(--accent); margin-left: 6px; }
.snake-board {
  display: grid; grid-template-columns: repeat(${GRID}, 1fr); gap: 1px;
  background: var(--border); padding: 4px;
  width: min(360px, 90vw); aspect-ratio: 1;
  border: 1px solid var(--accent); box-shadow: 0 0 30px var(--accent-glow);
}
.cell { background: var(--bg); aspect-ratio: 1; }
.cell.body { background: var(--accent); opacity: 0.7; }
.cell.head { background: var(--accent); box-shadow: 0 0 6px var(--accent); }
.cell.food { background: var(--accent-2); box-shadow: 0 0 8px var(--accent-2); animation: pulse 1.2s ease-in-out infinite; }
.snake-controls { display: grid; grid-template-columns: repeat(3, 44px); gap: 6px; }
.snake-controls .chip { display: grid; place-items: center; padding: 8px; font-size: 16px; }

/* ===== CHATBOT ===== */
.chat-fab {
  position: fixed; bottom: 24px; right: 24px;
  width: 56px; height: 56px; border-radius: 50%;
  background: var(--accent); color: #0a0a0a; border: none;
  cursor: pointer; display: grid; place-items: center;
  box-shadow: 0 4px 20px var(--accent-glow);
  transition: 0.2s; z-index: 50;
}
.chat-fab:hover { transform: scale(1.08); }
.chat-panel {
  position: fixed; bottom: 24px; right: 24px;
  width: 360px; max-width: calc(100vw - 48px);
  height: 480px; background: var(--surface); border: 1px solid var(--border);
  display: flex; flex-direction: column;
  box-shadow: 0 8px 40px rgba(0,0,0,0.5);
  animation: modalUp 0.25s ease-out; z-index: 200;
}
.chat-header {
  padding: 14px 16px; border-bottom: 1px solid var(--border);
  display: flex; justify-content: space-between; align-items: center;
}
.chat-title { font-size: 13px; font-weight: 600; margin: 0; }
.chat-sub { font-size: 10px; color: var(--text-dim); margin: 0; }
.chat-messages { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.msg { padding: 10px 14px; font-size: 14px; max-width: 85%; line-height: 1.5; }
.msg-bot { background: var(--surface-2); color: var(--text); align-self: flex-start; }
.msg-user { background: var(--accent); color: #0a0a0a; align-self: flex-end; }
.chat-form { padding: 12px; border-top: 1px solid var(--border); display: flex; gap: 8px; }
.chat-input {
  flex: 1; background: var(--surface-2); border: 1px solid var(--border);
  color: var(--text); padding: 8px 12px; font-size: 13px; outline: none;
  font-family: 'Sora', sans-serif;
}
.chat-input:focus { border-color: var(--accent); }

/* responsive */
@media (max-width: 700px) {
  .about-grid { grid-template-columns: 1fr; }
  .modal-body { padding: 20px; }
  .modal-h { font-size: 24px; }
  .chat-panel { width: calc(100vw - 24px); right: 12px; bottom: 12px; height: 70vh; }
  .chat-fab { right: 12px; bottom: 12px; }
  .intro-card { padding: 28px 22px; }
}
`;
