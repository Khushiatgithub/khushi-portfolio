/**
 * Galaxy — Full-Site Interactive Multi-Layer Starfield Engine
 * Zero-dependency Canvas 2D implementation supporting every prop from the user's spec:
 * density, glowIntensity, flareIntensity, starSpeed, mouseRepulsion, clickWarp,
 * starColors, hueShift, saturation, starSize, twinkleIntensity, speed,
 * rotationSpeed, layers, direction, repulsionStrength, mouseInteraction, intro, lightMode.
 */

(function () {
  "use strict";

  const DEFAULT_OPTIONS = {
    density: 1,
    glowIntensity: 0.3,
    flareIntensity: 1,
    starSpeed: 0.5,
    mouseRepulsion: true,
    clickWarp: true,
    starColors: [],
    hueShift: 140,
    saturation: 0,
    starSize: 1,
    twinkleIntensity: 0.3,
    speed: 1,
    rotationSpeed: 0.1,
    layers: 4,
    direction: "forward",
    repulsionStrength: 2,
    mouseInteraction: true,
    intro: true,
    lightMode: false,
  };

  function createGalaxy(canvas, userOpts = {}) {
    if (!canvas) return null;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return null;

    const opts = Object.assign({}, DEFAULT_OPTIONS, userOpts);
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let maxRadius = 1;
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    // Intro & Click-Warp physics
    let introProgress = opts.intro && !reducedMotion ? 0 : 1;
    let warpBoost = 0;
    let rotation = 0;

    // Pointer state (tracked globally so UI stays clickable)
    const pointer = { x: 0, y: 0, active: false, smoothX: 0, smoothY: 0 };

    // Star array across `layers` depth buckets + ambient deep-space dust + shooting stars
    let stars = [];
    let bgDust = [];
    const meteors = [];
    let nextMeteorIn = 3.2;

    function pickStarRGB(layerIdx, seed) {
      if (Array.isArray(opts.starColors) && opts.starColors.length > 0) {
        const hex = opts.starColors[Math.floor(seed * opts.starColors.length) % opts.starColors.length];
        return hexToRgb(hex) || [240, 246, 255];
      }
      // Saturation 0 gives crisp starlight white; subtle aqua/ice shift echoes hueShift=140
      if (opts.lightMode) {
        return seed > 0.72 ? [28, 142, 140] : [11, 19, 43];
      }
      const sat = Math.max(0, Math.min(1, opts.saturation));
      const baseHue = ((opts.hueShift % 360) + 360) % 360;
      if (sat < 0.01) {
        // Near-achromatic starlight with delicate cool sheen for depth
        const mix = layerIdx === 0 ? 0.06 : 0.14 * (seed > 0.65 ? 1 : 0.25);
        return hslToRgb(baseHue, mix, 0.94);
      }
      return hslToRgb((baseHue + (seed - 0.5) * 32) % 360, sat * 0.75, 0.86);
    }

    function hexToRgb(hex) {
      const m = String(hex || "").trim().replace("#", "");
      if (m.length === 3) {
        return [parseInt(m[0] + m[0], 16), parseInt(m[1] + m[1], 16), parseInt(m[2] + m[2], 16)];
      }
      if (m.length === 6) {
        return [parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4, 6), 16)];
      }
      return null;
    }

    function hslToRgb(h, s, l) {
      const k = (n) => (n + h / 30) % 12;
      const a = s * Math.min(l, 1 - l);
      const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
    }

    function makeStar(layer, randomZ = true) {
      const layerCount = Math.max(1, Math.round(opts.layers));
      const layerNorm = (layer + 1) / layerCount;
      const angle = Math.random() * Math.PI * 2;
      // Distribute across full viewport radius with slight center breathing
      const dist = Math.pow(Math.random(), 0.58) * maxRadius * 1.18;
      const seed = Math.random();
      const rgb = pickStarRGB(layer, seed);

      return {
        layer,
        layerNorm,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        z: randomZ ? 0.12 + Math.random() * 0.98 : 1.0 + Math.random() * 0.15,
        prevX: null,
        prevY: null,
        ox: 0, // repulsion offset X
        oy: 0, // repulsion offset Y
        baseSize: (0.45 + Math.pow(seed, 2.2) * 1.65) * (0.65 + layerNorm * 0.55) * opts.starSize,
        alpha: 0.35 + Math.random() * 0.65,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleRate: 0.9 + Math.random() * 2.4,
        hasFlare: seed > 0.92 && layer >= Math.max(0, layerCount - 2),
        rgb,
        seed,
      };
    }

    function populateStars() {
      const area = width * height;
      const baseCount = Math.round((area / 4400) * opts.density);
      const total = Math.max(120, Math.min(540, baseCount));
      const layerCount = Math.max(1, Math.round(opts.layers));
      stars = [];
      for (let i = 0; i < total; i++) {
        stars.push(makeStar(i % layerCount, true));
      }

      // Pinpoint background star-dust field so deep space feels vast and lush
      const dustCount = Math.max(90, Math.min(240, Math.round((area / 7500) * opts.density)));
      bgDust = Array.from({ length: dustCount }, () => {
        const tint = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.4 + Math.random() * 0.85,
          a: 0.18 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          rate: 0.5 + Math.random() * 1.4,
          aqua: tint > 0.84,
        };
      });
    }

    function spawnMeteor() {
      const fromTop = Math.random() > 0.3;
      const startX = fromTop ? Math.random() * width * 0.8 : -40;
      const startY = fromTop ? -30 : Math.random() * height * 0.45;
      const angle = (22 + Math.random() * 18) * (Math.PI / 180);
      const spd = 620 + Math.random() * 340;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        len: 100 + Math.random() * 110,
        life: 0,
        maxLife: 0.7 + Math.random() * 0.45,
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      cx = width * 0.5;
      cy = height * 0.5;
      maxRadius = Math.hypot(cx, cy);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populateStars();
      if (reducedMotion) renderFrame(0);
    }

    function renderFrame(dt) {
      elapsed += dt;

      // Ease intro warp burst (0 -> 1 over ~1.4s)
      if (introProgress < 1) {
        introProgress = Math.min(1, introProgress + dt * 0.72);
      }
      const introBoost = (1 - Math.pow(introProgress, 3)) * 5.2;

      // Decay click warp smoothly
      if (warpBoost > 0.001) {
        warpBoost *= Math.pow(0.08, dt);
      } else {
        warpBoost = 0;
      }

      // Smooth pointer for subtle parallax
      const targetPX = pointer.active ? (pointer.x - cx) : 0;
      const targetPY = pointer.active ? (pointer.y - cy) : 0;
      const lerp = 1 - Math.pow(0.04, dt);
      pointer.smoothX += (targetPX - pointer.smoothX) * lerp;
      pointer.smoothY += (targetPY - pointer.smoothY) * lerp;

      const totalSpeed = (opts.starSpeed * opts.speed) * (1 + introBoost + warpBoost);
      const dirSign = opts.direction === "backward" ? -1 : 1;

      if (!reducedMotion) {
        rotation += dt * opts.rotationSpeed * 0.14;
      }

      ctx.clearRect(0, 0, width, height);

      // Pinpoint deep-space starfield dust (far cosmic sky)
      for (let i = 0; i < bgDust.length; i++) {
        const d = bgDust[i];
        const tw = reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(elapsed * d.rate + d.phase);
        const da = (opts.lightMode ? d.a * 0.24 : d.a) * tw;
        ctx.fillStyle = opts.lightMode
          ? `rgba(11, 19, 43, ${da.toFixed(3)})`
          : d.aqua
            ? `rgba(145, 224, 222, ${da.toFixed(3)})`
            : `rgba(232, 240, 255, ${da.toFixed(3)})`;
        ctx.fillRect(d.x, d.y, d.r, d.r);
      }

      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);
      const isStreaking = warpBoost > 0.25 || introBoost > 0.35;
      const repulseRadius = Math.min(200, Math.max(120, width * 0.14));
      const repulseForce = opts.repulsionStrength * 28;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (!reducedMotion) {
          // Move star along Z axis (forward = z approaches 0 so star flies outward)
          const zStep = dt * 0.115 * totalSpeed * (0.45 + s.layerNorm * 0.85) * dirSign;
          s.z -= zStep;

          if (dirSign > 0 && s.z <= 0.06) {
            stars[i] = makeStar(s.layer, false);
            continue;
          }
          if (dirSign < 0 && s.z >= 1.18) {
            const ns = makeStar(s.layer, false);
            ns.z = 0.08;
            stars[i] = ns;
            continue;
          }
        }

        // Rotate star coordinates
        const rx = s.x * cosR - s.y * sinR;
        const ry = s.x * sinR + s.y * cosR;

        // Perspective projection
        const invZ = 1 / Math.max(0.06, s.z);
        const parallaxX = opts.mouseInteraction ? -pointer.smoothX * 0.045 * s.layerNorm : 0;
        const parallaxY = opts.mouseInteraction ? -pointer.smoothY * 0.045 * s.layerNorm : 0;

        let sx = cx + rx * (invZ * 0.62) + parallaxX;
        let sy = cy + ry * (invZ * 0.62) + parallaxY;

        // Mouse repulsion spring offset
        if (opts.mouseInteraction && opts.mouseRepulsion && pointer.active && !reducedMotion) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.01 && dist < repulseRadius) {
            const falloff = Math.pow(1 - dist / repulseRadius, 2);
            const tx = (dx / dist) * repulseForce * falloff * s.layerNorm;
            const ty = (dy / dist) * repulseForce * falloff * s.layerNorm;
            s.ox += (tx - s.ox) * (1 - Math.pow(0.008, dt));
            s.oy += (ty - s.oy) * (1 - Math.pow(0.008, dt));
          } else {
            s.ox *= Math.pow(0.03, dt);
            s.oy *= Math.pow(0.03, dt);
          }
        } else {
          s.ox *= Math.pow(0.03, dt);
          s.oy *= Math.pow(0.03, dt);
        }

        sx += s.ox;
        sy += s.oy;

        // Cull off-screen
        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
          s.prevX = null;
          s.prevY = null;
          continue;
        }

        // Depth fade-in near far plane + subtle twinkle
        const depthFade = Math.min(1, Math.max(0, (1.12 - s.z) * 1.45));
        const nearFade = Math.min(1, (s.z - 0.05) * 4.5);
        const twinkle = reducedMotion
          ? 1
          : 1 - opts.twinkleIntensity * (0.5 + 0.5 * Math.sin(elapsed * s.twinkleRate + s.twinklePhase));
        const baseAlpha = opts.lightMode ? s.alpha * 0.48 : s.alpha * 0.92;
        const alpha = Math.max(0.04, Math.min(1, baseAlpha * depthFade * nearFade * twinkle));

        const radius = Math.max(0.55, s.baseSize * Math.min(2.3, 0.55 + invZ * 0.34));
        const [r, g, b] = s.rgb;

        // Warp streak tail during intro or clickWarp
        if (isStreaking && s.prevX !== null && Math.hypot(sx - s.prevX, sy - s.prevY) < 160) {
          ctx.beginPath();
          ctx.moveTo(s.prevX, s.prevY);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.7, radius * 0.95);
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Soft glow halo
        if (opts.glowIntensity > 0 && radius > 0.9) {
          const glowR = radius * (2.8 + opts.glowIntensity * 5.2);
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
          const glowA = Math.min(0.45, alpha * opts.glowIntensity * (opts.lightMode ? 0.55 : 0.95));
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${glowA.toFixed(3)})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.beginPath();
          ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Crisp star core
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Delicate 4-point diffraction flare on hero stars
        if (s.hasFlare && opts.flareIntensity > 0 && !opts.lightMode) {
          const flareLen = radius * (4.2 + opts.flareIntensity * 4.5);
          const flareA = Math.min(0.75, alpha * 0.55 * opts.flareIntensity);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${flareA.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(sx - flareLen, sy);
          ctx.lineTo(sx + flareLen, sy);
          ctx.moveTo(sx, sy - flareLen);
          ctx.lineTo(sx, sy + flareLen);
          ctx.stroke();
        }

        s.prevX = sx;
        s.prevY = sy;
      }

      // Occasional graceful shooting stars across deep space
      if (!reducedMotion && !opts.lightMode) {
        nextMeteorIn -= dt;
        if (nextMeteorIn <= 0) {
          spawnMeteor();
          nextMeteorIn = 4.5 + Math.random() * 6.5;
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.life += dt;
          if (m.life >= m.maxLife) {
            meteors.splice(i, 1);
            continue;
          }
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          const progress = m.life / m.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const mag = Math.hypot(m.vx, m.vy);
          const tx = m.x - (m.vx / mag) * m.len;
          const ty = m.y - (m.vy / mag) * m.len;

          const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
          grad.addColorStop(0, `rgba(235, 252, 252, ${(0.88 * fade).toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(91, 192, 190, ${(0.45 * fade).toFixed(3)})`);
          grad.addColorStop(1, "rgba(91, 192, 190, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function tick(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      renderFrame(dt);
      rafId = requestAnimationFrame(tick);
    }

    function onMouseMove(e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }

    function onMouseLeave() {
      pointer.active = false;
    }

    function onClick(e) {
      if (!opts.clickWarp || reducedMotion) return;
      // Trigger smooth warp boost on click (subtle on UI controls, stronger on background)
      const isControl = e.target && e.target.closest && e.target.closest("a, button, input, select, textarea, .modal-sheet");
      warpBoost = Math.min(7.5, warpBoost + (isControl ? 1.8 : 4.6));
    }

    function onVisibility() {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!reducedMotion && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onClick, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    if (!reducedMotion) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    return {
      setLightMode(isLight) {
        opts.lightMode = Boolean(isLight);
        stars.forEach((s) => {
          s.rgb = pickStarRGB(s.layer, s.seed);
        });
        if (reducedMotion) renderFrame(0);
      },
      triggerWarp(strength = 5) {
        if (!reducedMotion) warpBoost = Math.min(8, warpBoost + strength);
      },
      destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseleave", onMouseLeave);
        window.removeEventListener("mousedown", onClick);
        document.removeEventListener("visibilitychange", onVisibility);
      },
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("galaxy-canvas");
    if (!canvas) return;
    window.GalaxyBG = createGalaxy(canvas, {
      density: 1,
      glowIntensity: 0.3,
      flareIntensity: 1,
      starSpeed: 0.5,
      mouseRepulsion: true,
      clickWarp: true,
      starColors: [],
      hueShift: 140,
      saturation: 0,
      starSize: 1,
      twinkleIntensity: 0.3,
      speed: 1,
      rotationSpeed: 0.1,
      layers: 4,
      direction: "forward",
      repulsionStrength: 2,
      mouseInteraction: true,
      intro: true,
      lightMode: false,
    });
  });
})();
