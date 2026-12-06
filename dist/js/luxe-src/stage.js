/* ============================================================================
   MERGEN — صحنه‌ی سه‌بعدی مشترک (رندرر، نور، سایه، ذرات، کنترل دوربین)
   ============================================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const ease = (t) => 1 - Math.pow(1 - t, 3);

export class Stage {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.opts = { controls: false, autoRotate: 0.35, dais: false, particles: false, offsetX: 0, ...opts };
    this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.visible = true;
    this.pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    this.clock = new THREE.Clock();
    this.tween = null;
    this.model = null;
    this.fitRadius = 1.6;
    this.fitTarget = new THREE.Vector3(0, 0.45, 0);
    this.autoRotate = this.reduce ? 0 : this.opts.autoRotate;
    this._idleTimer = 0;

    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }));
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true;
    r.localClippingEnabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.setClearColor(0x000000, 0);

    const scene = (this.scene = new THREE.Scene());
    const pm = new THREE.PMREMGenerator(r);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.7;
    pm.dispose();

    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

    const key = new THREE.DirectionalLight(0xfff0d8, 2.6);
    key.position.set(3.2, 5.2, 3.4);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = key.shadow.camera.bottom = -3.2;
    key.shadow.camera.right = key.shadow.camera.top = 3.2;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 16;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.02;
    key.shadow.radius = 5;
    scene.add(key);
    this.key = key;
    const fill = new THREE.DirectionalLight(0x9fd8c4, 0.5);
    fill.position.set(-4, 2.2, -1.5);
    scene.add(fill);
    this.fill = fill;
    const rim = new THREE.SpotLight(0xffd9a0, 60, 14, 0.7, 0.8, 1.6);
    rim.position.set(-2.4, 3.2, -3.2);
    rim.target.position.set(0, 0.5, 0);
    scene.add(rim, rim.target);

    // کف: فقط سایه + هاله‌ی نور
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.5 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);
    const glowC = document.createElement('canvas');
    glowC.width = glowC.height = 256;
    const gx = glowC.getContext('2d');
    const gg = gx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gg.addColorStop(0, 'rgba(201,161,90,.42)');
    gg.addColorStop(0.45, 'rgba(201,161,90,.12)');
    gg.addColorStop(1, 'rgba(201,161,90,0)');
    gx.fillStyle = gg;
    gx.fillRect(0, 0, 256, 256);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(glowC), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.002;
    glow.scale.set(5, 5, 1);
    scene.add(glow);
    this.glow = glow;

    this.pivot = new THREE.Group();
    scene.add(this.pivot);

    if (this.opts.dais) this._makeDais();
    if (this.opts.particles) this._makeParticles();

    if (this.opts.controls) {
      const c = (this.controls = new OrbitControls(this.camera, canvas));
      c.enableDamping = true;
      c.dampingFactor = 0.07;
      c.enablePan = false;
      c.minPolarAngle = 0.35;
      c.maxPolarAngle = Math.PI / 2 - 0.04;
      c.rotateSpeed = 0.7;
      c.zoomSpeed = 0.7;
      c.addEventListener('start', () => { this.autoRotateHold = true; clearTimeout(this._idleTimer); });
      c.addEventListener('end', () => {
        clearTimeout(this._idleTimer);
        this._idleTimer = setTimeout(() => { this.autoRotateHold = false; }, 3500);
      });
    } else {
      window.addEventListener('pointermove', (e) => {
        const b = canvas.getBoundingClientRect();
        this.pointer.x = ((e.clientX - b.left) / b.width - 0.5) * 2;
        this.pointer.y = ((e.clientY - b.top) / b.height - 0.5) * 2;
      }, { passive: true });
    }

    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(canvas.parentElement || canvas);
    this._io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) this._tick(); }, { threshold: 0 });
    this._io.observe(canvas);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this._tick(); });
    this.resize();
    this._running = false;
    this._tick();
  }

  _makeDais() {
    const g = new THREE.Group();
    const top = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45, 1.5, 0.07, 96),
      new THREE.MeshPhysicalMaterial({ color: '#0e1a15', roughness: 0.25, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.15 }),
    );
    top.position.y = 0.035;
    top.receiveShadow = true;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.012, 12, 128), new THREE.MeshStandardMaterial({ color: '#c9a15a', metalness: 1, roughness: 0.2 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.07;
    g.add(top, ring);
    g.position.y = 0;
    this.daisH = 0.07;
    this.scene.add(g);
    this.dais = g;
  }

  _makeParticles() {
    const n = 140;
    const pos = new Float32Array(n * 3);
    this._pv = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 7;
      pos[i * 3 + 1] = Math.random() * 3.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
      this._pv[i] = 0.02 + Math.random() * 0.05;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,230,180,1)');
    g.addColorStop(1, 'rgba(255,230,180,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 32, 32);
    this.particles = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.045, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.scene.add(this.particles);
  }

  resize() {
    const p = this.canvas.parentElement || this.canvas;
    const w = Math.max(1, p.clientWidth), h = Math.max(1, p.clientHeight);
    this.size = { w, h };
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this._frame();
  }

  /* دوربین را طوری قرار می‌دهد که مدل در کادر جا شود */
  _frame() {
    if (!this.size) return;
    const { w, h } = this.size;
    const aspect = w / h;
    const fovV = THREE.MathUtils.degToRad(this.camera.fov);
    const fovH = 2 * Math.atan(Math.tan(fovV / 2) * aspect);
    const dist = (this.fitRadius / Math.sin(Math.min(fovV, fovH) / 2)) * 1.08;
    const dir = (this._dir ||= new THREE.Vector3(0.5, 0.28, 1).normalize());
    if (this.controls) {
      // نگه‌داشتن زاویه‌ی فعلی کاربر هنگام تغییر اندازه
      const cur = this.camera.position.clone().sub(this.controls.target);
      if (cur.length() > 0.01 && this._framed) dir.copy(cur.normalize());
      this.controls.target.copy(this.fitTarget);
      this.camera.position.copy(this.fitTarget).addScaledVector(dir, dist);
      this.controls.minDistance = dist * 0.45;
      this.controls.maxDistance = dist * 1.5;
      this.controls.update();
    } else {
      this.camera.position.copy(this.fitTarget).addScaledVector(dir, dist);
      this.camera.lookAt(this.fitTarget);
      this._camBase = this.camera.position.clone();
    }
    this._framed = true;
    // مدل را در دسکتاپ کمی به چپ می‌بریم تا جا برای متن باشد
    if (this.opts.offsetX && aspect > 1.15) this.camera.setViewOffset(w, h, w * this.opts.offsetX, 0, w, h);
    else this.camera.clearViewOffset();
  }

  resetView() {
    this._dir = new THREE.Vector3(0.5, 0.28, 1).normalize();
    this._framed = false;
    this._frame();
  }

  _fitModel(group) {
    const b = new THREE.Box3().setFromObject(group);
    const size = b.getSize(new THREE.Vector3());
    const base = this.daisH || 0;
    this.fitRadius = Math.max(size.x, size.z, size.y * 1.1) * 0.62 + (this.opts.dais ? 0.35 : 0.15);
    this.fitTarget.set(0, base + size.y * 0.46, 0);
    this.glow.scale.setScalar(Math.max(size.x, size.z) * 2.6);
    this.glow.position.y = base + 0.002;
    group.position.y = base;
    this._frame();
  }

  /* مدل جدید با انیمیشن ورود/خروج */
  show(group, { instant = false } = {}) {
    const old = this.model;
    this.model = group;
    const doIn = () => {
      this.pivot.clear();
      this.pivot.add(group);
      this._fitModel(group);
      if (instant || this.reduce) { group.scale.setScalar(1); return; }
      group.scale.setScalar(0.88);
      this.tween = { t: 0, dur: 0.9, group, from: 0.88, y: 0.12 };
    };
    if (old && !instant && !this.reduce) {
      this.tween = { t: 0, dur: 0.35, group: old, out: true, then: doIn };
    } else doIn();
  }

  setPaused(v) { this.visible = !v; if (!v) this._tick(); }

  _tick() {
    if (this._running) return;
    this._running = true;
    const loop = () => {
      if (!this.visible || document.hidden) { this._running = false; return; }
      this._render();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  _render() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    // انیمیشن ورود/خروج
    const tw = this.tween;
    if (tw) {
      tw.t += dt / tw.dur;
      const k = Math.min(1, tw.t);
      if (tw.out) {
        const e = ease(k);
        tw.group.scale.setScalar(1 - e * 0.14);
        tw.group.position.y = (this.daisH || 0) - e * 0.06;
        if (k >= 1) { this.tween = null; tw.then(); }
      } else {
        const e = ease(k);
        tw.group.scale.setScalar(tw.from + (1 - tw.from) * e);
        tw.group.position.y = (this.daisH || 0) + (1 - e) * -tw.y * 0.5;
        if (k >= 1) { this.tween = null; tw.group.position.y = this.daisH || 0; }
      }
    }
    if (this.controls) {
      this.controls.autoRotate = this.autoRotate > 0 && !this.autoRotateHold;
      this.controls.autoRotateSpeed = this.autoRotate * 4;
      this.controls.update();
    } else {
      if (this.autoRotate) this.pivot.rotation.y += dt * this.autoRotate;
      const p = this.pointer;
      p.sx += (p.x - p.sx) * 0.05;
      p.sy += (p.y - p.sy) * 0.05;
      if (this._camBase && !this.reduce) {
        this.camera.position.x = this._camBase.x + p.sx * 0.35;
        this.camera.position.y = this._camBase.y - p.sy * 0.18;
        this.camera.lookAt(this.fitTarget);
      }
    }
    if (this.particles) {
      const a = this.particles.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        let y = a.getY(i) + this._pv[i] * dt * (this.reduce ? 0 : 1);
        if (y > 3.6) y = 0;
        a.setY(i, y);
        a.setX(i, a.getX(i) + Math.sin(t * 0.3 + i) * 0.0006);
      }
      a.needsUpdate = true;
    }
    if (this.onFrame) this.onFrame(this);
    this.renderer.render(this.scene, this.camera);
  }
}

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (e) { return false; }
}
