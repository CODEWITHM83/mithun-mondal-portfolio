/* ============================================================================
   MITHUN MONDAL — Interactive Neural Constellation & Cursor Spotlight Engine
   Deep midnight-navy aurora + magnetic cursor-connected node graph + ripples
   Works 100% offline with zero dependencies (file:// & http:// safe)
   ============================================================================ */

(function () {
  "use strict";

  const PRESETS = [
    { name: "Trail", density: 0.96, linkDist: 148, cursorDist: 215, pull: 0.020, trails: true, glow: 1.16 },
    { name: "Mesh", density: 1.0, linkDist: 145, cursorDist: 200, pull: 0.018, trails: false, glow: 1.0 },
    { name: "Dense", density: 1.48, linkDist: 162, cursorDist: 230, pull: 0.024, trails: false, glow: 1.1 },
    { name: "Calm", density: 0.58, linkDist: 130, cursorDist: 175, pull: 0.012, trails: false, glow: 0.8 },
  ];

  class SpatialScene {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.state = {
        activePreset: 0,
        manualPreset: 0,
        scroll: 0,
        velocity: 0,
      };
      this.preset = PRESETS[0];

      this.w = 0;
      this.h = 0;
      this.dpr = 1;

      this.mouse = { x: -999, y: -999, active: false };
      this.smoothMouse = { x: -999, y: -999 };
      this.lastMouse = { x: -999, y: -999 };

      this.nodes = [];
      this.ripples = [];
      this.trails = [];
      this.ribbon = [];

      this.fpsCallback = null;
      this.frameCount = 0;
      this.lastFpsCheck = performance.now();
      this.startTime = performance.now();
      this.isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      this.init();
    }

    init() {
      if (!this.ctx) return;

      this.resize();
      window.addEventListener("resize", () => this.resize());

      window.addEventListener("pointermove", (e) => {
        if (!this.mouse.active) {
          this.smoothMouse.x = e.clientX;
          this.smoothMouse.y = e.clientY;
          this.lastMouse.x = e.clientX;
          this.lastMouse.y = e.clientY;
        }
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
        this.mouse.active = true;

        // Smooth glowing fluid ribbon + floating luminous micro-particles in "Trail" mode
        if (this.preset.trails) {
          const dx = e.clientX - this.lastMouse.x;
          const dy = e.clientY - this.lastMouse.y;
          const speed = Math.min(Math.hypot(dx, dy), 45);
          this.ribbon.push({ x: e.clientX, y: e.clientY, life: 1.0 });
          if (this.ribbon.length > 34) this.ribbon.shift();

          if (speed > 1.5) {
            const count = speed > 16 ? 2 : 1;
            for (let k = 0; k < count; k++) {
              this.trails.push({
                x: e.clientX + (Math.random() - 0.5) * 6,
                y: e.clientY + (Math.random() - 0.5) * 6,
                vx: -dx * 0.035 + (Math.random() - 0.5) * 0.8,
                vy: -dy * 0.035 + (Math.random() - 0.5) * 0.8,
                r: 2.2 + speed * 0.14,
                alpha: 0.85,
                hue: Math.random() > 0.35 ? 172 : 226,
              });
            }
            if (this.trails.length > 110) this.trails.splice(0, this.trails.length - 110);
          }
          this.lastMouse.x = e.clientX;
          this.lastMouse.y = e.clientY;
        }
      }, { passive: true });

      window.addEventListener("pointerleave", () => {
        this.mouse.active = false;
      });

      window.addEventListener("pointerdown", (e) => {
        // Ignore right clicks
        if (e.button !== 0) return;
        this.ripples.push({
          x: e.clientX,
          y: e.clientY,
          r: 14,
          maxR: 170,
          alpha: 0.65,
        });
        // Soft outward impulse on nearby nodes
        for (let i = 0; i < this.nodes.length; i++) {
          const n = this.nodes[i];
          const dx = n.x - e.clientX;
          const dy = n.y - e.clientY;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 185) {
            const force = (1 - dist / 185) * 2.6;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }
      }, { passive: true });

      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.floor(this.w * this.dpr);
      this.canvas.height = Math.floor(this.h * this.dpr);
      this.canvas.style.width = this.w + "px";
      this.canvas.style.height = this.h + "px";
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.seedNodes();
    }

    seedNodes() {
      const area = (this.w * this.h) / 14500;
      const baseCount = Math.max(42, Math.min(115, Math.round(area)));
      const targetCount = Math.round(baseCount * this.preset.density);

      this.nodes = [];
      for (let i = 0; i < targetCount; i++) {
        const speed = this.isReduced ? 0.08 : 0.28 + Math.random() * 0.34;
        const angle = Math.random() * Math.PI * 2;
        this.nodes.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          baseVx: Math.cos(angle) * speed,
          baseVy: Math.sin(angle) * speed,
          r: 1.25 + Math.random() * 1.45,
          phase: Math.random() * Math.PI * 2,
          tint: Math.random() > 0.26 ? "teal" : "indigo",
        });
      }
    }

    setScroll(progress, velocity) {
      this.state.scroll = progress;
      this.state.velocity = velocity;
    }

    setPreset(index) {
      const safe = Math.max(0, Math.min(PRESETS.length - 1, index));
      this.state.activePreset = safe;
      this.state.manualPreset = safe;
      this.preset = PRESETS[safe];
      this.seedNodes();
      if (!this.preset.trails) {
        this.trails = [];
        this.ribbon = [];
      }
    }

    onFps(cb) {
      this.fpsCallback = cb;
    }

    drawBackdrop(t) {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;

      // Deep midnight-navy base matching reference screenshot
      ctx.fillStyle = "#060b16";
      ctx.fillRect(0, 0, w, h);

      // Soft drifting ambient emerald-teal glow (right side / mid)
      const g1x = w * (0.78 + Math.sin(t * 0.14) * 0.06);
      const g1y = h * (0.36 + Math.cos(t * 0.11) * 0.08 - this.state.scroll * 0.08);
      const g1 = ctx.createRadialGradient(g1x, g1y, 10, g1x, g1y, Math.max(w, h) * 0.44);
      g1.addColorStop(0, `rgba(13, 148, 136, ${0.15 * this.preset.glow})`);
      g1.addColorStop(0.5, `rgba(15, 118, 110, ${0.055 * this.preset.glow})`);
      g1.addColorStop(1, "rgba(6, 11, 22, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Subtle indigo atmospheric glow (left/bottom-left)
      const g2x = w * (0.20 + Math.cos(t * 0.12) * 0.05);
      const g2y = h * (0.62 + Math.sin(t * 0.15) * 0.07);
      const g2 = ctx.createRadialGradient(g2x, g2y, 10, g2x, g2y, Math.max(w, h) * 0.42);
      g2.addColorStop(0, `rgba(67, 56, 202, ${0.12 * this.preset.glow})`);
      g2.addColorStop(0.55, `rgba(49, 46, 129, ${0.045 * this.preset.glow})`);
      g2.addColorStop(1, "rgba(6, 11, 22, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Smooth cursor-following radial spotlight halo
      if (this.mouse.active) {
        const sx = this.smoothMouse.x;
        const sy = this.smoothMouse.y;
        const sr = 290;
        const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, sr);
        sg.addColorStop(0, `rgba(45, 212, 191, ${0.13 * this.preset.glow})`);
        sg.addColorStop(0.36, `rgba(56, 189, 248, ${0.065 * this.preset.glow})`);
        sg.addColorStop(0.68, `rgba(99, 102, 241, ${0.03 * this.preset.glow})`);
        sg.addColorStop(1, "rgba(6, 11, 22, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    loop(now) {
      const ctx = this.ctx;
      if (!ctx) return;

      const t = (now - this.startTime) * 0.001;
      const w = this.w;
      const h = this.h;
      const mx = this.smoothMouse.x;
      const my = this.smoothMouse.y;
      const p = this.preset;

      // Smooth damped pointer interpolation matching the hollow cursor ring
      if (this.mouse.active) {
        this.smoothMouse.x += (this.mouse.x - this.smoothMouse.x) * 0.22;
        this.smoothMouse.y += (this.mouse.y - this.smoothMouse.y) * 0.22;
      }

      this.drawBackdrop(t);

      // Subtle scroll-velocity drift applied softly to Y
      const scrollDrift = Math.max(-2.2, Math.min(2.2, this.state.velocity * 0.04));

      // Update nodes
      const nodes = this.nodes;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // Gentle relaxation back toward natural cruise velocity after click impulse
        n.vx += (n.baseVx - n.vx) * 0.015;
        n.vy += (n.baseVy - n.vy) * 0.015;

        n.x += n.vx;
        n.y += n.vy - scrollDrift;

        // Soft magnetic pull toward cursor when close (never collapsing right on top)
        if (this.mouse.active) {
          const dx = mx - n.x;
          const dy = my - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 46 && dist < p.cursorDist * 1.1) {
            const k = (1 - dist / (p.cursorDist * 1.1)) * p.pull;
            n.x += dx * k;
            n.y += dy * k;
          }
        }

        // Wrap around viewport softly
        const pad = 28;
        if (n.x < -pad) n.x = w + pad;
        if (n.x > w + pad) n.x = -pad;
        if (n.y < -pad) n.y = h + pad;
        if (n.y > h + pad) n.y = -pad;
      }

      // Draw node-to-node hairline constellation edges
      const linkDist = p.linkDist;
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > linkDist || Math.abs(dy) > linkDist) continue;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.24;
            // Brighten edges that sit near the cursor spotlight
            let boost = 1;
            if (this.mouse.active) {
              const midX = (a.x + b.x) * 0.5;
              const midY = (a.y + b.y) * 0.5;
              const cd = Math.hypot(midX - mx, midY - my);
              if (cd < 220) boost = 1 + (1 - cd / 220) * 1.1;
            }
            ctx.strokeStyle = a.tint === "teal" || b.tint === "teal"
              ? `rgba(45, 212, 191, ${Math.min(alpha * boost, 0.48)})`
              : `rgba(129, 140, 248, ${Math.min(alpha * boost, 0.42)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw crisp cursor-to-node web connections (signature screenshot effect!)
      if (this.mouse.active) {
        const cDist = p.cursorDist;
        ctx.lineWidth = 1.05;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dx = n.x - mx;
          const dy = n.y - my;
          if (Math.abs(dx) > cDist || Math.abs(dy) > cDist) continue;
          const dist = Math.hypot(dx, dy);
          if (dist > 14 && dist < cDist) {
            const alpha = (1 - dist / cDist) * 0.58;
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing data nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const twinkle = 0.72 + 0.28 * Math.sin(t * 1.6 + n.phase);
        const nearCursor = this.mouse.active
          ? Math.max(0, 1 - Math.hypot(n.x - mx, n.y - my) / p.cursorDist)
          : 0;
        const radius = n.r + nearCursor * 1.1;
        const alpha = Math.min(0.95, 0.48 * twinkle + nearCursor * 0.45);

        ctx.fillStyle = n.tint === "teal"
          ? `rgba(94, 234, 212, ${alpha})`
          : `rgba(129, 140, 248, ${alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (nearCursor > 0.35) {
          ctx.fillStyle = `rgba(45, 212, 191, ${nearCursor * 0.22})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Smooth glowing tapered ribbon trail in "Trail" mode
      if (this.ribbon.length > 1) {
        for (let i = this.ribbon.length - 1; i >= 0; i--) {
          this.ribbon[i].life -= 0.042;
          if (this.ribbon[i].life <= 0) this.ribbon.splice(i, 1);
        }
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < this.ribbon.length; i++) {
          const a = this.ribbon[i - 1];
          const b = this.ribbon[i];
          const ratio = i / this.ribbon.length;
          const life = Math.min(a.life, b.life);
          if (life <= 0) continue;
          ctx.strokeStyle = `rgba(45, 212, 191, ${life * ratio * 0.52})`;
          ctx.lineWidth = Math.max(0.8, life * ratio * 10);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(165, 180, 252, ${life * ratio * 0.32})`;
          ctx.lineWidth = Math.max(0.6, life * ratio * 4);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Optional luminous trail particles in "Trail" mode
      if (this.trails.length > 0) {
        for (let i = this.trails.length - 1; i >= 0; i--) {
          const tr = this.trails[i];
          tr.x += tr.vx;
          tr.y += tr.vy;
          tr.r *= 0.96;
          tr.alpha -= 0.022;
          if (tr.alpha <= 0.01 || tr.r < 0.3) {
            this.trails.splice(i, 1);
            continue;
          }
          const tg = ctx.createRadialGradient(tr.x, tr.y, 0, tr.x, tr.y, tr.r * 2.4);
          tg.addColorStop(0, `hsla(${tr.hue}, 86%, 68%, ${tr.alpha})`);
          tg.addColorStop(1, `hsla(${tr.hue}, 86%, 68%, 0)`);
          ctx.fillStyle = tg;
          ctx.beginPath();
          ctx.arc(tr.x, tr.y, tr.r * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Click sonar ripples
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += 4.6;
        rp.alpha -= 0.018;
        if (rp.alpha <= 0.01 || rp.r > rp.maxR) {
          this.ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(45, 212, 191, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // FPS reporter
      this.frameCount++;
      if (now - this.lastFpsCheck >= 650) {
        const fps = Math.round((this.frameCount * 1000) / (now - this.lastFpsCheck));
        this.frameCount = 0;
        this.lastFpsCheck = now;
        if (this.fpsCallback) this.fpsCallback(Math.min(fps, 120));
      }

      requestAnimationFrame(this.loop);
    }
  }

  window.SpatialScene = SpatialScene;
})();
