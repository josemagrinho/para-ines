/* ==========================================================================
   Uma Pequena Surpresa para a Inês — Experiência Interativa de Presente
   ========================================================================== */

(() => {
  // ---- Referências DOM ----
  const body = document.body;
  const stageEnvelope = document.getElementById('stage-envelope');
  const stageNote = document.getElementById('stage-note');
  const stageCinema = document.getElementById('stage-cinema');
  const keepsake = document.getElementById('keepsake');

  const envelopeCard = document.getElementById('envelope-card');
  const waxSealBtn = document.getElementById('wax-seal-btn');
  const openEnvelopeTextBtn = document.getElementById('open-envelope-text-btn');

  const playSurpriseBtn = document.getElementById('play-surprise-btn');
  const video = document.getElementById('surprise-video');
  const videoPlayOverlay = document.getElementById('video-play-overlay');
  const videoStatusText = document.getElementById('video-status-text');
  const unlockKeepsakeBtn = document.getElementById('unlock-keepsake-btn');
  const unlockBtnLabel = document.getElementById('unlock-btn-label');

  const rewrapTopBtn = document.getElementById('rewrap-top-btn');
  const rewrapBottomBtn = document.getElementById('rewrap-bottom-btn');
  const replayVideoBtn = document.getElementById('replay-video-btn');
  const moreConfettiBtn = document.getElementById('more-confetti-btn');
  const addCalendarBtn = document.getElementById('add-calendar-btn');

  const stampPassportBtn = document.getElementById('stamp-passport-btn');
  const stampBtnText = document.getElementById('stamp-btn-text');
  const passportStamp = document.getElementById('passport-stamp');

  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const countdownHeading = document.getElementById('countdown-heading');

  let isEnvelopeOpening = false;
  let isKeepsakeUnlocked = false;
  let isPassportStamped = false;

  // =========================================================================
  // 1. MOTOR DE CONFETES EM PAPEL (Paleta inspirada no vídeo)
  // =========================================================================
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  const CONFETTI_COLORS = [
    '#D94B52', // Vermelho de Londres
    '#E8B44C', // Dourado das luzes
    '#52A3AE', // Azul-petróleo do céu
    '#DF6B8F', // Rosa buganvília
    '#F5E5C6', // Papel creme
    '#F28B50', // Laranja lanterna
  ];

  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function launchConfetti({ count = 90, originY = 0.42, spread = 1 } = {}) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 1.4) - Math.PI * 1.2;
      const speed = (4 + Math.random() * 9.5) * spread;
      particles.push({
        x: w * (0.2 + Math.random() * 0.6),
        y: h * originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
        vy: -Math.abs(Math.sin(angle) * speed) - Math.random() * 4.5,
        size: 6 + Math.random() * 7,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        tilt: Math.random() * Math.PI,
        vTilt: 0.08 + Math.random() * 0.08,
        shape: Math.random() < 0.22 ? 'circle' : 'rect',
        alpha: 1,
        gravity: 0.18 + Math.random() * 0.08,
        drag: 0.985,
      });
    }
    if (!rafId) {
      rafId = requestAnimationFrame(tickConfetti);
    }
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.tilt += p.vTilt;

      if (p.y > window.innerHeight + 30) {
        p.alpha -= 0.08;
      } else if (p.y > window.innerHeight * 0.78) {
        p.alpha -= 0.015;
      }

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const wobbleH = Math.max(2, Math.abs(Math.cos(p.tilt)) * p.size * 0.65);
        ctx.fillRect(-p.size * 0.5, -wobbleH * 0.5, p.size, wobbleH);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tickConfetti);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  // =========================================================================
  // 2. ATO I -> ATO II: ABRIR O ENVELOPE DE PRESENTE
  // =========================================================================
  function openEnvelope() {
    if (isEnvelopeOpening) return;
    isEnvelopeOpening = true;

    envelopeCard.classList.add('is-opening');
    launchConfetti({ count: 55, originY: 0.48, spread: 0.85 });

    window.setTimeout(() => {
      stageEnvelope.hidden = true;
      stageNote.hidden = false;
      rewrapTopBtn.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 820);
  }

  waxSealBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openEnvelope();
  });
  envelopeCard.addEventListener('click', openEnvelope);
  openEnvelopeTextBtn.addEventListener('click', openEnvelope);

  // =========================================================================
  // 3. ATO II -> ATO III: ENTRAR NO PALCO DO VÍDEO
  // =========================================================================
  function enterCinemaAndPlay() {
    stageNote.hidden = true;
    stageCinema.hidden = false;
    rewrapTopBtn.hidden = false;
    body.classList.add('mode-cinema');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          videoPlayOverlay.hidden = true;
        })
        .catch(() => {
          // Caso o browser bloqueie autoplay com som, mostra o botão de play
          videoPlayOverlay.hidden = false;
        });
    }
  }

  playSurpriseBtn.addEventListener('click', enterCinemaAndPlay);

  videoPlayOverlay.addEventListener('click', () => {
    videoPlayOverlay.hidden = true;
    video.play().catch(() => {});
  });

  video.addEventListener('play', () => {
    videoPlayOverlay.hidden = true;
    if (!isKeepsakeUnlocked) {
      videoStatusText.textContent = 'Aproveita o filme ✨';
    }
  });

  // =========================================================================
  // 4. ATO III -> ATO IV: DESBLOQUEAR A RECORDAÇÃO
  // =========================================================================
  function unlockKeepsake({ scrollToSection = true, celebrate = true } = {}) {
    const firstUnlock = !isKeepsakeUnlocked;
    isKeepsakeUnlocked = true;

    // Volta suavemente ao fundo de papel mantendo o vídeo acessível no topo
    body.classList.remove('mode-cinema');
    keepsake.hidden = false;
    videoStatusText.textContent = 'Surpresa desbloqueada! Faz scroll para veres tudo 🎉';
    unlockBtnLabel.textContent = 'Ir para a tua recordação ↓';

    if (celebrate && firstUnlock) {
      launchConfetti({ count: 140, originY: 0.35, spread: 1.15 });
      window.setTimeout(() => {
        launchConfetti({ count: 80, originY: 0.25, spread: 1.05 });
      }, 360);
    }

    if (scrollToSection) {
      window.setTimeout(() => {
        keepsake.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, firstUnlock ? 320 : 60);
    }
  }

  video.addEventListener('ended', () => {
    unlockKeepsake({ scrollToSection: true, celebrate: true });
  });

  unlockKeepsakeBtn.addEventListener('click', () => {
    unlockKeepsake({ scrollToSection: true, celebrate: !isKeepsakeUnlocked });
  });

  // =========================================================================
  // 5. CONTAGEM DECRESCENTE PARA 21 DE JANEIRO
  // =========================================================================
  function getNextTripDates() {
    const now = new Date();
    let year = now.getFullYear();
    // Viagem de 21 a 26 de Janeiro (mês 0)
    const tripEnd = new Date(year, 0, 27, 0, 0, 0);
    if (now >= tripEnd) {
      year += 1;
    }
    return {
      year,
      start: new Date(year, 0, 21, 9, 0, 0),
      end: new Date(year, 0, 27, 0, 0, 0),
    };
  }

  const tripDates = getNextTripDates();

  function updateCountdown() {
    const now = new Date();
    const diff = tripDates.start.getTime() - now.getTime();

    if (diff <= 0) {
      countdownHeading.textContent = 'CHEGOU A HORA DE LONDRES!';
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    cdDays.textContent = String(days).padStart(2, '0');
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMins.textContent = String(mins).padStart(2, '0');
    cdSecs.textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // =========================================================================
  // 6. EXTRAS INTERATIVOS: CARIMBO, CALENDÁRIO (.ICS), REVER E REEMBRULHAR
  // =========================================================================
  stampPassportBtn.addEventListener('click', () => {
    isPassportStamped = !isPassportStamped;
    if (isPassportStamped) {
      passportStamp.classList.add('is-visible');
      stampPassportBtn.classList.add('is-stamped');
      stampBtnText.textContent = 'Passaporte Carimbado! 🇬🇧';
      launchConfetti({ count: 65, originY: 0.52, spread: 0.9 });
    } else {
      passportStamp.classList.remove('is-visible');
      stampPassportBtn.classList.remove('is-stamped');
      stampBtnText.textContent = 'Carimbar o Passaporte ✓';
    }
  });

  addCalendarBtn.addEventListener('click', () => {
    const y = tripDates.year;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Surpresa Londres Ines//PT',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:surpresa-londres-ines-${y}@recordacao`,
      `DTSTART;VALUE=DATE:${y}0121`,
      `DTEND;VALUE=DATE:${y}0127`,
      'SUMMARY:Viagem Surpresa a Londres! ✨🇬🇧',
      'LOCATION:Londres, Reino Unido',
      'DESCRIPTION:A nossa aventura de inverno em Londres — Warner Bros. Studio Tour (The Making of Harry Potter), Mamma Mia! The Party e cinco dias inesquecíveis juntos!',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `surpresa-londres-${y}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    launchConfetti({ count: 45, originY: 0.45, spread: 0.8 });
  });

  replayVideoBtn.addEventListener('click', () => {
    body.classList.add('mode-cinema');
    stageCinema.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      video.currentTime = 0;
      video.play().catch(() => {
        videoPlayOverlay.hidden = false;
      });
    }, 350);
  });

  moreConfettiBtn.addEventListener('click', () => {
    launchConfetti({ count: 110, originY: 0.55, spread: 1.15 });
  });

  function rewrapGift() {
    video.pause();
    video.currentTime = 0;
    isEnvelopeOpening = false;
    isKeepsakeUnlocked = false;
    isPassportStamped = false;

    envelopeCard.classList.remove('is-opening');
    passportStamp.classList.remove('is-visible');
    stampPassportBtn.classList.remove('is-stamped');
    stampBtnText.textContent = 'Carimbar o Passaporte ✓';
    videoStatusText.textContent = 'Vê até ao fim para desbloquear a tua recordação';
    unlockBtnLabel.textContent = 'Já viste o filme? Revelar recordação ↓';

    body.classList.remove('mode-cinema');
    stageNote.hidden = true;
    stageCinema.hidden = true;
    keepsake.hidden = true;
    rewrapTopBtn.hidden = true;
    stageEnvelope.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  rewrapTopBtn.addEventListener('click', rewrapGift);
  rewrapBottomBtn.addEventListener('click', rewrapGift);
})();
