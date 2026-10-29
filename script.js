/**
 * Riyansh Bhosale — Cinematic Space-Inspired Interactive Engine (V3 Masterpiece)
 * 3D Gateway Globe, 5-Word Pure White Trait Flash, Heavy Code Stream, Suspended "Enter?"
 * Sequence, Web Audio Synth Engine & 3D Celestial Visuals
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initCosmicGateway(prefersReducedMotion);
  initSpaceCanvas(prefersReducedMotion);
  initCelestialSphere(prefersReducedMotion);
  if (!prefersReducedMotion) {
    init3DCardTilt();
    initAmbientGlow();
  }
  initMobileMenu();
  initCopyEmail();
  initScrollSpy();
  initSoundToggle();
});

/* ==========================================================================
   0. CINEMATIC SCI-FI AUDIO ENGINE (Epic Trailer Swells, Heavy Hits & Risers)
   ========================================================================== */
let soundEnabled = true;
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// 1. Deep Cinematic Sub-Bass Swell & Ominous Tension Drone (Hans Zimmer Style)
function playCinematicSwell() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'sawtooth';
  osc2.type = 'triangle';

  osc1.frequency.setValueAtTime(42, now);
  osc1.frequency.exponentialRampToValueAtTime(85, now + 4.5);

  osc2.frequency.setValueAtTime(42.5, now); // Detuned stereo width
  osc2.frequency.exponentialRampToValueAtTime(85.8, now + 4.5);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(75, now);
  filter.frequency.exponentialRampToValueAtTime(320, now + 4.0);
  filter.Q.setValueAtTime(3.5, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.38, now + 0.8);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 6.2);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 6.3);
  osc2.stop(now + 6.3);
}

// 2. Heavy Cinematic Impact Hit (For each bold word)
function playHeavyImpact(index) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();

  // Sub punch
  const baseFreq = 84 - index * 4;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(24, now + 0.45);

  oscGain.gain.setValueAtTime(0.52, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.6);

  // Transient impact texture
  const click = ctx.createOscillator();
  const clickGain = ctx.createGain();
  click.type = 'triangle';
  click.frequency.setValueAtTime(350 + index * 60, now);
  click.frequency.exponentialRampToValueAtTime(80, now + 0.08);

  clickGain.gain.setValueAtTime(0.18, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  click.connect(clickGain);
  clickGain.connect(ctx.destination);

  click.start(now);
  click.stop(now + 0.09);
}

// 3. Accelerating High-Tech Tension Ticks (During heavy code)
function playTensionTick(pitchMult = 1.0) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(620 * pitchMult, now);
  osc.frequency.exponentialRampToValueAtTime(1240 * pitchMult, now + 0.04);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1300 * pitchMult, now);
  filter.Q.setValueAtTime(2.5, now);

  gain.gain.setValueAtTime(0.09, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.05);
}

// 4. Tension Freeze (Vacuum drop before Enter?)
function playTensionFreeze() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Eerie falling high tension tone
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(740, now);
  osc.frequency.exponentialRampToValueAtTime(220, now + 2.4);

  gain.gain.setValueAtTime(0.06, now);
  gain.gain.linearRampToValueAtTime(0.001, now + 2.4);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 2.45);

  // Cinematic suspense heartbeat at 1.0s
  const heartOsc = ctx.createOscillator();
  const heartGain = ctx.createGain();

  heartOsc.type = 'sine';
  heartOsc.frequency.setValueAtTime(54, now + 1.0);
  heartOsc.frequency.exponentialRampToValueAtTime(24, now + 1.4);

  heartGain.gain.setValueAtTime(0, now);
  heartGain.gain.setValueAtTime(0.35, now + 1.0);
  heartGain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);

  heartOsc.connect(heartGain);
  heartGain.connect(ctx.destination);

  heartOsc.start(now + 1.0);
  heartOsc.stop(now + 1.5);
}

// 5. Massive Cinematic Climax Boom (On ENTER)
function playClimaxBoom() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(140, now);
  osc1.frequency.exponentialRampToValueAtTime(24, now + 1.8);

  osc2.type = 'sawtooth';
  osc2.frequency.setValueAtTime(170, now);
  osc2.frequency.exponentialRampToValueAtTime(30, now + 1.8);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(450, now);
  filter.frequency.exponentialRampToValueAtTime(50, now + 1.8);
  filter.Q.setValueAtTime(3.5, now);

  gain.gain.setValueAtTime(0.65, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 2.3);
  osc2.stop(now + 2.3);

  // Crystalline sparkle riser
  const riser = ctx.createOscillator();
  const riserGain = ctx.createGain();
  riser.type = 'sine';
  riser.frequency.setValueAtTime(350, now);
  riser.frequency.exponentialRampToValueAtTime(1400, now + 0.6);

  riserGain.gain.setValueAtTime(0.12, now);
  riserGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

  riser.connect(riserGain);
  riserGain.connect(ctx.destination);

  riser.start(now);
  riser.stop(now + 0.75);
}

function initSoundToggle() {
  const toggleBtn = document.getElementById('soundToggleBtn');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    toggleBtn.innerHTML = soundEnabled
      ? `<svg class="sound-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg> <span>Sound: ON</span>`
      : `<svg class="sound-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg> <span>Sound: OFF</span>`;
  });
}

/* ==========================================================================
   1. 3D COSMIC GATEWAY (INTERACTIVE GLOBE & CINEMATIC REVEAL SEQUENCE)
   ========================================================================== */
function initCosmicGateway(reducedMotion) {
  const gateway = document.getElementById('cosmicGateway');
  const canvas = document.getElementById('gatewayCanvas');
  const enterBtn = document.getElementById('gatewayEnterBtn');
  const skipBtn = document.getElementById('gatewaySkipBtn');

  if (!gateway || !canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const radius = Math.min(width, height) * 0.22;
  const centerX = width / 2;
  const centerY = height * 0.42;

  const points = [];
  const pointCount = 180;

  for (let i = 0; i < pointCount; i++) {
    const phi = Math.acos(-1 + (2 * i) / pointCount);
    const theta = Math.sqrt(pointCount * Math.PI) * phi;

    const x = radius * Math.cos(theta) * Math.sin(phi);
    const y = radius * Math.sin(theta) * Math.sin(phi);
    const z = radius * Math.cos(phi);

    points.push({
      x,
      y,
      z,
      origX: x,
      origY: y,
      origZ: z,
      vx: (x / radius) * (Math.random() * 16 + 10),
      vy: (y / radius) * (Math.random() * 16 + 10),
      vz: (z / radius) * (Math.random() * 16 + 10),
      size: Math.random() * 2.2 + 1.2,
      color: i % 4 === 0 ? '#38bdf8' : i % 5 === 0 ? '#fbbf24' : '#ffffff'
    });
  }

  let githubOrbitAngle = 0;
  const githubOrbitRadius = radius * 1.45;

  let rotX = 0.2;
  let rotY = 0;
  let isExploding = false;
  let isSuspended = false; // Freeze animation on "Enter?"
  let explosionProgress = 0;
  let sequenceTimeouts = [];

  const traits = [
    "CURIOUS",
    "ANALYTICAL",
    "BUILDER AT HEART",
    "OPEN-SOURCE ENTHUSIAST",
    "VISIONARY"
  ];

  const heavyCodeLines = [
    "> INITIALIZING QUANT_CORE v4.18 [READY]",
    "> MOUNTING DISTRIBUTED RUNTIME: Rishihood_CS_AI ...",
    "> COMPILING ALGORITHMIC TENSORS ... [64-BIT SIMD OPTIMIZED]",
    "> VERIFYING AOSSIE PULL_REQUEST PIPELINES ... [MERGED & VERIFIED]",
    "> CONNECTING COGNITIVE REPOSITORY TREE ... [100%]",
    "> QUANTUM SYSTEM COMPILED: ZERO ERRORS"
  ];

  function skipDirectly() {
    sequenceTimeouts.forEach((id) => clearTimeout(id));
    isExploding = true;
    gateway.classList.add('gateway-hidden');
  }

  function triggerExpansion() {
    if (isExploding) return;
    isExploding = true;

    // Initialize Web Audio on user gesture & launch trailer swell
    getAudioContext();
    playCinematicSwell();

    // 1. Hide the initial landing prompt
    const ui = document.querySelector('.gateway-ui-overlay');
    if (ui) ui.style.opacity = '0';

    const traitOverlay = document.getElementById('gatewayTraitOverlay');
    const traitText = document.getElementById('gatewayTraitText');
    const codeStream = document.getElementById('gatewayCodeStream');
    const codeContainer = document.getElementById('codeStreamLines');
    const terminalEnterLine = document.getElementById('terminalEnterLine');
    const terminalEnterConfirmed = document.getElementById('terminalEnterConfirmed');

    if (!traitOverlay || !traitText) {
      setTimeout(() => gateway.classList.add('gateway-hidden'), 800);
      return;
    }

    // 2. Activate Trait Flash Overlay (5 Pure Solid Bold White Words)
    traitOverlay.classList.add('active');

    const wordDuration = 840; // luxurious, distinct trailer pacing
    traits.forEach((word, index) => {
      const id = setTimeout(() => {
        playHeavyImpact(index);
        traitText.textContent = word;
        traitText.classList.remove('animate-flash');
        void traitText.offsetWidth; // Reflow
        traitText.classList.add('animate-flash');
      }, index * wordDuration);
      sequenceTimeouts.push(id);
    });

    const codeStartTime = traits.length * wordDuration + 150;

    // 3. Heavy Code Compilation Stream inside Terminal
    const codeId = setTimeout(() => {
      traitOverlay.classList.remove('active');
      if (codeStream && codeContainer) {
        codeStream.classList.add('active');
        codeContainer.innerHTML = '';
        if (terminalEnterLine) terminalEnterLine.style.display = 'none';
        if (terminalEnterConfirmed) terminalEnterConfirmed.style.display = 'none';

        heavyCodeLines.forEach((line, idx) => {
          const lineId = setTimeout(() => {
            playTensionTick(1 + idx * 0.14);
            const div = document.createElement('div');
            div.className =
              idx === heavyCodeLines.length - 1
                ? 'code-stream-line success'
                : idx % 2 === 0
                ? 'code-stream-line highlight'
                : 'code-stream-line';
            div.textContent = line;
            codeContainer.appendChild(div);
          }, idx * 210);
          sequenceTimeouts.push(lineId);
        });
      }
    }, codeStartTime);
    sequenceTimeouts.push(codeId);

    // 4. Prompt line appears right at the end of the code stream
    const enterPromptStartTime = codeStartTime + heavyCodeLines.length * 210 + 350;

    const enterPromptId = setTimeout(() => {
      isSuspended = true; // Animation pauses/freezes in suspense
      playTensionFreeze();

      if (terminalEnterLine) {
        terminalEnterLine.style.display = 'flex';
      }

      // 2.5 seconds suspense pause
      const confirmId = setTimeout(() => {
        if (terminalEnterLine) terminalEnterLine.style.display = 'none';
        if (terminalEnterConfirmed) terminalEnterConfirmed.style.display = 'flex';
        playClimaxBoom();

        // Reveal main portfolio smoothly
        const finalRevealId = setTimeout(() => {
          gateway.classList.add('gateway-hidden');
        }, 650);
        sequenceTimeouts.push(finalRevealId);
      }, 2500);

      sequenceTimeouts.push(confirmId);
    }, enterPromptStartTime);
    sequenceTimeouts.push(enterPromptId);
  }

  if (enterBtn) enterBtn.addEventListener('click', triggerExpansion);
  if (skipBtn) skipBtn.addEventListener('click', skipDirectly);
  canvas.addEventListener('click', triggerExpansion);

  function renderGateway() {
    ctx.clearRect(0, 0, width, height);

    if (!isExploding) {
      rotY += 0.009;
      rotX += 0.0015;
      githubOrbitAngle += 0.02;
    } else if (!isSuspended) {
      explosionProgress += 0.032;
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += p.vx * 1.5;
        p.y += p.vy * 1.5;
        p.z += p.vz * 1.5;
      }
    }

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    // Atmospheric Glow
    if (!isExploding) {
      const g = ctx.createRadialGradient(centerX, centerY, radius * 0.5, centerX, centerY, radius * 1.4);
      g.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      g.addColorStop(0.5, 'rgba(168, 85, 247, 0.08)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Project and render sphere nodes
    const projected = [];
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      let x1 = p.x * cosY - p.z * sinY;
      let z1 = p.z * cosY + p.x * sinY;
      let y1 = p.y * cosX - z1 * sinX;
      let z2 = z1 * cosX + p.y * sinX;

      const fov = 420;
      const scale = Math.max(0.01, fov / (fov + z2));
      const px = centerX + x1 * scale;
      const py = centerY + y1 * scale;

      projected.push({
        x: px,
        y: py,
        z: z2,
        size: p.size * scale,
        color: p.color
      });
    }

    projected.sort((a, b) => a.z - b.z);

    // Draw connecting lines if not exploded yet
    if (!isExploding) {
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        if (p1.z < -radius * 0.6) continue;

        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < 46) {
            const alpha = (1 - dist / 46) * 0.28 * ((p1.z + radius) / (2 * radius));
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
    }

    // Draw nodes
    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      const alpha = isExploding ? Math.max(0, 1 - explosionProgress) : 0.4 + 0.6 * ((p.z + radius) / (2 * radius));
      ctx.save();
      ctx.globalAlpha = Math.max(0.05, alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, p.size), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Orbiting 3D GitHub Satellite Badge
    if (!isExploding) {
      const ghX = Math.cos(githubOrbitAngle) * githubOrbitRadius;
      const ghY = Math.sin(githubOrbitAngle) * githubOrbitRadius * 0.35;
      const ghZ = Math.sin(githubOrbitAngle) * githubOrbitRadius;

      const x1 = ghX * cosY - ghZ * sinY;
      const z1 = ghZ * cosY + ghX * sinY;
      const y1 = ghY * cosX - z1 * sinX;
      const z2 = z1 * cosX + ghY * sinX;

      const scale = 420 / (420 + z2);
      const px = centerX + x1 * scale;
      const py = centerY + y1 * scale;

      ctx.save();
      ctx.translate(px, py);
      ctx.scale(scale, scale);

      ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '9px JetBrains Mono, monospace';
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'center';
      ctx.fillText('GitHub', 0, 22);

      ctx.restore();
    }

    requestAnimationFrame(renderGateway);
  }

  requestAnimationFrame(renderGateway);
}

/* ==========================================================================
   2. BREATHTAKING MILKY WAY & MULTI-LAYERED STARFIELD ENGINE
   ========================================================================== */
function initSpaceCanvas(reducedMotion) {
  const canvas = document.getElementById('spaceCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const starCount = Math.min(Math.floor((width * height) / 4500), 280);
  const stars = [];

  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.3,
      alpha: Math.random() * 0.8 + 0.2,
      baseAlpha: Math.random() * 0.7 + 0.3,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      depth: Math.random() * 2 + 1,
      color: getRandomStarColor()
    });
  }

  function getRandomStarColor() {
    const colors = ['#ffffff', '#e0f2fe', '#ede9fe', '#fef3c7', '#bae6fd'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  const shootingStars = [];
  function spawnShootingStar() {
    if (reducedMotion) return;
    if (Math.random() < 0.015 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * (height * 0.4),
        length: Math.random() * 80 + 40,
        speed: Math.random() * 7 + 9,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
        opacity: 1
      });
    }
  }

  let targetMouseX = 0;
  let targetMouseY = 0;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX - width / 2) * 0.03;
    targetMouseY = (e.clientY - height / 2) * 0.03;
  });

  function render() {
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    ctx.clearRect(0, 0, width, height);

    const g1 = ctx.createRadialGradient(
      width * 0.2 + mouseX * 0.5,
      height * 0.25 + mouseY * 0.5,
      10,
      width * 0.2 + mouseX * 0.5,
      height * 0.25 + mouseY * 0.5,
      width * 0.55
    );
    g1.addColorStop(0, 'rgba(14, 30, 70, 0.28)');
    g1.addColorStop(0.5, 'rgba(88, 28, 135, 0.14)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = ctx.createRadialGradient(
      width * 0.75 - mouseX * 0.8,
      height * 0.65 - mouseY * 0.8,
      10,
      width * 0.75 - mouseX * 0.8,
      height * 0.65 - mouseY * 0.8,
      width * 0.5
    );
    g2.addColorStop(0, 'rgba(30, 58, 138, 0.22)');
    g2.addColorStop(0.6, 'rgba(6, 78, 59, 0.08)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];

      if (!reducedMotion) {
        s.alpha += Math.sin(Date.now() * s.twinkleSpeed) * 0.015;
        if (s.alpha > 1) s.alpha = 1;
        if (s.alpha < 0.15) s.alpha = 0.15;
      }

      const renderX = s.x + mouseX / s.depth;
      const renderY = s.y + mouseY / s.depth;

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(renderX, renderY, s.size, 0, Math.PI * 2);
      ctx.fill();

      if (s.size > 1.3) {
        ctx.shadowBlur = 8;
        ctx.shadowColor = s.color;
        ctx.arc(renderX, renderY, s.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    spawnShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.opacity -= 0.02;

      if (ss.opacity <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = ss.opacity;
      const tailX = ss.x - Math.cos(ss.angle) * ss.length;
      const tailY = ss.y - Math.sin(ss.angle) * ss.length;

      const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(1, '#ffffff');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(ss.x, ss.y);
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* ==========================================================================
   3. HERO 3D INTERACTIVE CELESTIAL SPHERE
   ========================================================================== */
function initCelestialSphere(reducedMotion) {
  const canvas = document.getElementById('celestialSphereCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = canvas.parentElement.offsetWidth || 380);
  let height = (canvas.height = canvas.parentElement.offsetHeight || 380);

  window.addEventListener('resize', () => {
    if (canvas.parentElement) {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    }
  });

  const radius = Math.min(width, height) * 0.36;
  const centerX = width / 2;
  const centerY = height / 2;

  const points = [];
  const pointCount = 130;

  for (let i = 0; i < pointCount; i++) {
    const phi = Math.acos(-1 + (2 * i) / pointCount);
    const theta = Math.sqrt(pointCount * Math.PI) * phi;

    points.push({
      x: radius * Math.cos(theta) * Math.sin(phi),
      y: radius * Math.sin(theta) * Math.sin(phi),
      z: radius * Math.cos(phi),
      size: Math.random() * 2 + 1
    });
  }

  const satellites = [
    { angle: 0, radius: radius * 1.35, speed: 0.018, tilt: 0.45, color: '#38bdf8' },
    { angle: Math.PI, radius: radius * 1.5, speed: -0.012, tilt: -0.5, color: '#a855f7' },
    { angle: Math.PI / 2, radius: radius * 1.25, speed: 0.022, tilt: 0.8, color: '#10b981' }
  ];

  let rotX = 0.25;
  let rotY = 0;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - lastMouseX;
    const deltaY = e.clientY - lastMouseY;
    rotY += deltaX * 0.007;
    rotX += deltaY * 0.007;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }
  });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - lastMouseX;
    const deltaY = e.touches[0].clientY - lastMouseY;
    rotY += deltaX * 0.007;
    rotX += deltaY * 0.007;
    lastMouseX = e.touches[0].clientX;
    lastMouseY = e.touches[0].clientY;
  });

  function renderSphere() {
    ctx.clearRect(0, 0, width, height);

    if (!isDragging && !reducedMotion) {
      rotY += 0.006;
      rotX += 0.001;
    }

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const glowGrad = ctx.createRadialGradient(centerX, centerY, radius * 0.6, centerX, centerY, radius * 1.25);
    glowGrad.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
    glowGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.06)');
    glowGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 1.25, 0, Math.PI * 2);
    ctx.fill();

    drawRing(0, 0, radius, rotX, rotY, 'rgba(56, 189, 248, 0.25)');
    drawRing(Math.PI / 4, 0, radius, rotX, rotY, 'rgba(99, 102, 241, 0.18)');
    drawRing(-Math.PI / 4, 0, radius, rotX, rotY, 'rgba(99, 102, 241, 0.18)');
    drawRing(0, Math.PI / 2, radius, rotX, rotY, 'rgba(168, 85, 247, 0.18)');

    const projected = [];
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      let x1 = p.x * cosY - p.z * sinY;
      let z1 = p.z * cosY + p.x * sinY;
      let y1 = p.y * cosX - z1 * sinX;
      let z2 = z1 * cosX + p.y * sinX;

      const fov = 400;
      const scale = fov / (fov + z2);
      const projX = centerX + x1 * scale;
      const projY = centerY + y1 * scale;

      projected.push({
        x: projX,
        y: projY,
        z: z2,
        size: p.size * scale
      });
    }

    projected.sort((a, b) => a.z - b.z);

    for (let i = 0; i < projected.length; i++) {
      const p1 = projected[i];
      if (p1.z < -radius * 0.6) continue;

      for (let j = i + 1; j < projected.length; j++) {
        const p2 = projected[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

        if (dist < 42) {
          const alpha = (1 - dist / 42) * 0.25 * ((p1.z + radius) / (2 * radius));
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      const alpha = 0.3 + 0.7 * ((p1.z + radius) / (2 * radius));
      ctx.fillStyle = `rgba(240, 249, 255, ${Math.max(0.1, alpha)})`;
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, Math.max(0.8, p1.size), 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < satellites.length; i++) {
      const sat = satellites[i];
      if (!reducedMotion) sat.angle += sat.speed;

      const satX = Math.cos(sat.angle) * sat.radius;
      const satY = Math.sin(sat.angle) * sat.radius * Math.cos(sat.tilt);
      const satZ = Math.sin(sat.angle) * sat.radius * Math.sin(sat.tilt);

      const x1 = satX * cosY - satZ * sinY;
      const z1 = satZ * cosY + satX * sinY;
      const y1 = satY * cosX - z1 * sinX;
      const z2 = z1 * cosX + satY * sinX;

      const scale = 400 / (400 + z2);
      const screenX = centerX + x1 * scale;
      const screenY = centerY + y1 * scale;

      ctx.save();
      ctx.fillStyle = sat.color;
      ctx.shadowBlur = 12;
      ctx.shadowColor = sat.color;
      ctx.beginPath();
      ctx.arc(screenX, screenY, 3.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(renderSphere);
  }

  function drawRing(lat, lon, r, rx, ry, strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1;
    ctx.beginPath();

    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      let x = r * Math.cos(lat) * Math.cos(t);
      let y = r * Math.sin(lat);
      let z = r * Math.cos(lat) * Math.sin(t);

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      const y1 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const scale = 400 / (400 + z2);
      const px = centerX + x1 * scale;
      const py = centerY + y1 * scale;

      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  requestAnimationFrame(renderSphere);
}

/* ==========================================================================
   4. 3D CARD TILT WITH SPECULAR REFLECTION
   ========================================================================== */
function init3DCardTilt() {
  const cards = document.querySelectorAll(
    '.achievement-card, .project-card, .spotlight-card, .bento-card, .skill-category-card'
  );

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotX = ((y - centerY) / centerY) * -6.5;
      const rotY = ((x - centerX) / centerX) * 6.5;

      card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* ==========================================================================
   5. AMBIENT MOUSE SPOTLIGHT FOLLOWER
   ========================================================================== */
function initAmbientGlow() {
  const glow = document.getElementById('ambientGlow');
  if (!glow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;
    glow.style.left = `${currentX}px`;
    glow.style.top = `${currentY}px`;
    requestAnimationFrame(animateGlow);
  }

  requestAnimationFrame(animateGlow);
}

/* ==========================================================================
   6. MOBILE MENU DRAWER
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !drawer) return;

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    drawer.classList.toggle('open');
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !menuBtn.contains(e.target)) {
      drawer.classList.remove('open');
    }
  });
}

/* ==========================================================================
   7. 1-CLICK EMAIL COPY & TOAST NOTIFICATION
   ========================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyBadge = document.getElementById('copyBadge');
  const emailText = 'bhosaleriyansh@gmail.com';

  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(emailText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = emailText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      if (copyBadge) copyBadge.textContent = 'Copied!';
      showToast('Email address copied to clipboard!');

      setTimeout(() => {
        if (copyBadge) copyBadge.textContent = 'Copy';
      }, 2500);
    } catch (err) {
      console.error(err);
      showToast('Copied: ' + emailText);
    }
  });
}

function showToast(message) {
  const toast = document.getElementById('toastNotice');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast) return;

  if (toastMsg) toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* ==========================================================================
   8. SCROLL SPY FOR NAVIGATION
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 160;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   9. PROJECT MODAL DEEP-DIVE
   ========================================================================== */
const projectDetails = {
  opensphere: {
    statusBadge: "IN ACTIVE DEVELOPMENT • PLATFORM CONCEPT",
    tag: "Open Source Discovery & Mentorship Platform",
    title: "OpenSphere",
    summary:
      "A flagship platform concept currently in active development, engineered to eliminate the friction and intimidation aspiring engineers face when contributing to open source repositories.",
    features: [
      {
        title: "Intelligent Organization & Issue Matcher",
        desc: "Filters and highlights welcoming open-source repositories featuring active 'good first issues' and documented onboarding roadmaps."
      },
      {
        title: "PR Contribution Lifecycle & Guide",
        desc: "Interactive step-by-step guidance on clean git branching conventions, pull request templates, and addressing maintainer reviews."
      },
      {
        title: "Contributor Readiness Roadmap",
        desc: "Organizes milestones, contribution tracking, and target organizations systematically for student developers."
      }
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "GitHub REST API", "FastAPI Architecture"]
  },
  amazon: {
    statusBadge: "COMPLETED WORK • SYSTEM REPRODUCTION",
    tag: "Frontend Architecture & System Reproduction",
    title: "Amazon E-Commerce Architecture",
    summary:
      "A full-featured responsive frontend reproduction engineered from scratch to master modern component layouts, client-side state, and complex UI interactions.",
    features: [
      {
        title: "Dynamic Shopping Cart & Cart Calculations",
        desc: "Client-side state management handling item addition, removal, quantity recalculation, and subtotal pricing."
      },
      {
        title: "Fluid Multi-Grid Responsive Layouts",
        desc: "Engineered with modern CSS Grid and Flexbox to mirror real-world e-commerce navigation, multi-level dropdowns, and fluid feeds."
      },
      {
        title: "Clean DOM Manipulation",
        desc: "Modular vanilla JavaScript separation of UI rendering logic and data structures without framework bloat."
      }
    ],
    tech: ["HTML5 Semantic Elements", "Modern CSS3 (Flexbox & Grid)", "Vanilla JavaScript (ES6+)", "Responsive Design Principles"]
  }
};

window.openProjectModal = function (projectId) {
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const project = projectDetails[projectId];

  if (!modal || !modalBody || !project) return;

  const isWip = projectId === 'opensphere';
  const badgeColor = isWip
    ? 'color: #7dd3fc; background: rgba(56, 189, 248, 0.15); border: 1px solid rgba(56, 189, 248, 0.4);'
    : 'color: #6ee7b7; background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.4);';

  const featuresHtml = project.features
    .map(
      (f) => `
    <div style="margin-bottom: 0.9rem; padding: 0.95rem; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 10px;">
      <div style="font-weight: 700; color: #ffffff; font-size: 0.95rem; margin-bottom: 0.25rem;">${f.title}</div>
      <div style="color: #94a3b8; font-size: 0.88rem; line-height: 1.5;">${f.desc}</div>
    </div>
  `
    )
    .join('');

  const techHtml = project.tech
    .map(
      (t) => `
    <span style="font-family: var(--font-mono); font-size: 0.75rem; color: #38bdf8; background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.25); padding: 0.28rem 0.7rem; border-radius: 6px;">${t}</span>
  `
    )
    .join('');

  modalBody.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-bottom: 0.75rem;">
      <span style="display: inline-block; padding: 0.25rem 0.65rem; border-radius: 9999px; font-family: var(--font-mono); font-size: 0.72rem; font-weight: 700; letter-spacing: 0.05em; ${badgeColor}">
        ${project.statusBadge}
      </span>
      <span style="font-family: var(--font-mono); font-size: 0.76rem; color: #94a3b8; text-transform: uppercase;">
        // ${project.tag}
      </span>
    </div>

    <h2 style="font-size: 1.85rem; font-weight: 800; color: #ffffff; letter-spacing: -0.02em; margin-bottom: 0.75rem;">
      ${project.title}
    </h2>

    <p style="color: #94a3b8; font-size: 0.96rem; line-height: 1.62; margin-bottom: 1.5rem;">
      ${project.summary}
    </p>

    <div style="margin-bottom: 1.5rem;">
      <div style="font-size: 0.82rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #f8fafc; margin-bottom: 0.75rem;">
        Key Architectural Capabilities
      </div>
      ${featuresHtml}
    </div>

    <div>
      <div style="font-size: 0.82rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #f8fafc; margin-bottom: 0.6rem;">
        Technologies Used
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${techHtml}
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function () {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.closeProjectModal();
  }
});
