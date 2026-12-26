document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Clean Toast Notification
  const downloadBtns = document.querySelectorAll('.btn-download-action');
  const nsDownloadBtns = document.querySelectorAll('.btn-ns-download');
  const nnDownloadBtns = document.querySelectorAll('.btn-nn-download');
  const nkDownloadBtns = document.querySelectorAll('.btn-nk-download');
  const nmApkBtns = document.querySelectorAll('.btn-nm-apk-download');
  const nmWinBtns = document.querySelectorAll('.btn-nm-win-download');
  const nmakeDownloadBtns = document.querySelectorAll('.btn-nmake-download');
  const pendingAppBtns = document.querySelectorAll('[data-app-pending]');
  const demoAppBtns = document.querySelectorAll('[data-app-demo]');
  const toast = document.getElementById('download-toast');
  const toastTitle = toast ? toast.querySelector('h4') : null;
  const toastBody = toast ? toast.querySelector('p') : null;
  const toastClose = document.getElementById('toast-close');
  let toastTimer = null;

  function hideToast() {
    if (!toast) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
  }

  function showToast(titleText, bodyText) {
    if (!toast) return;
    if (toastTimer) clearTimeout(toastTimer);
    if (toastTitle) toastTitle.textContent = titleText;
    if (toastBody) toastBody.textContent = bodyText;

    toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    toastTimer = setTimeout(hideToast, 4000);
  }

  downloadBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(
        'Helpniche APK ডাউনলোড শুরু হয়েছে',
        'ডাউনলোড শেষ হলে ফাইলটি ওপেন করে ফোনে ইনস্টল করে নিন।'
      );
    });
  });

  nsDownloadBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(
        'NC Storage APK ডাউনলোড শুরু হয়েছে',
        'ডাউনলোড শেষ হলে ফাইলটি ওপেন করে ফোনে ইনস্টল করে নিন।'
      );
    });
  });

  nnDownloadBtns.forEach(btn => {
    if (!btn.hasAttribute('data-app-pending')) {
      btn.addEventListener('click', () => {
        showToast(
          'Niche Notes APK ডাউনলোড শুরু হয়েছে',
          'ডাউনলোড শেষ হলে ফাইলটি ওপেন করে ফোনে ইনস্টল করে নিন।'
        );
      });
    }
  });

  nkDownloadBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(
        'NC Khata APK (v1.1.1) ডাউনলোড শুরু হয়েছে',
        'ডাউনলোড শেষ হলে ফাইলটি ওপেন করে ফোনে ইনস্টল করে নিন।'
      );
    });
  });

  nmApkBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(
        'NicheMate APK (v7.5.4) ডাউনলোড শুরু হয়েছে',
        'ডাউনলোড শেষ হলে ফাইলটি ওপেন করে ফোনে ইনস্টল করে নিন।'
      );
    });
  });

  nmWinBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(
        'NicheMate Windows EXE (v7.5.4) ডাউনলোড শুরু হয়েছে',
        'প্রথমবার রান করার সময় SmartScreen দেখালে More info → Run anyway ক্লিক করুন।'
      );
    });
  });

  nmakeDownloadBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(
        'NicheMake APK (v1.7.6) ডাউনলোড শুরু হয়েছে',
        'ডাউনলোড শেষ হলে ফাইলটি ওপেন করে ফোনে ইনস্টল করে নিন।'
      );
    });
  });

  pendingAppBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const appName = btn.getAttribute('data-app-pending') || 'App';
      showToast(
        `${appName} — রিলিজ প্রস্তুতি চলছে`,
        `${appName}-এর অফিশিয়াল APK ডাউনলোড লিংক শীঘ্রই যুক্ত হবে।`
      );
    });
  });

  demoAppBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const appName = btn.getAttribute('data-app-demo') || 'App';
      showToast(
        `${appName} APK — শীঘ্রই আসছে`,
        `${appName}-এর অফিশিয়াল ডাউনলোড লিংক শীঘ্রই এখানে যুক্ত করা হবে।`
      );
    });
  });

  if (toastClose && toast) {
    toastClose.addEventListener('click', hideToast);
  }

  // 3. Interactive Focus Timer Preset Switcher (helpniche.html)
  const focusPills = document.querySelectorAll('.focus-time-pill');
  const focusTimerDisplay = document.getElementById('focus-timer-clock');
  const focusProgressCircle = document.getElementById('focus-ring-progress');

  focusPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const timeVal = pill.getAttribute('data-time');
      const offsetVal = pill.getAttribute('data-offset') || '75';

      focusPills.forEach(p => {
        p.classList.remove('bg-emerald-500', 'text-zinc-950', 'border-emerald-400');
        p.classList.add('bg-zinc-900', 'text-zinc-300', 'border-zinc-800');
      });

      pill.classList.remove('bg-zinc-900', 'text-zinc-300', 'border-zinc-800');
      pill.classList.add('bg-emerald-500', 'text-zinc-950', 'border-emerald-400');

      if (focusTimerDisplay) focusTimerDisplay.textContent = timeVal;
      if (focusProgressCircle) focusProgressCircle.style.strokeDashoffset = offsetVal;
    });
  });

  // 4. Interactive App Screen Switcher (helpniche.html)
  const screenTabs = document.querySelectorAll('.screen-tab-btn');
  const screenImg = document.getElementById('showcase-screen-img');
  const screenTitle = document.getElementById('showcase-screen-title');
  const screenDesc = document.getElementById('showcase-screen-desc');

  const screenData = {
    home: {
      src: 'assets/images/screen-home.png',
      title: 'হোম ড্যাশবোর্ড ও নেটওয়ার্ক সুরক্ষা',
      desc: 'এক নজরে সুরক্ষা স্ট্যাটাস, সোশ্যাল ও নেটওয়ার্ক কন্ট্রোল, প্যানিক বাটন এবং দৈনিক রিমাইন্ডার।'
    },
    streak: {
      src: 'assets/images/screens/helpniche-streak.jpg',
      title: 'Iron Will — লাইভ স্ট্রিক ও লক্ষ্য ট্র্যাকার',
      desc: 'সেকেন্ড ধরে ক্লিন ডে গণনা, মাইলস্টোন ব্যাজ এবং রিল্যাপ্সের কারণ নোট করে নিজেকে শুধরে নেওয়ার সুবিধা।'
    },
    routine: {
      src: 'assets/images/screens/helpniche-routine.jpg',
      title: 'রুটিন ও দৈনন্দিন আমল',
      desc: 'ডেইলি টার্গেট, ডিজিটাল তসবিহ, নামাজের অ্যালার্ম, অটো সাইলেন্ট এবং আনলক গার্ড—সব এক জায়গায়।'
    }
  };

  let screenSwitchTimer = null;
  screenTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-screen');
      if (screenData[target] && screenImg) {
        screenTabs.forEach(t => {
          t.classList.remove('bg-zinc-100', 'text-zinc-950', 'border-zinc-100');
          t.classList.add('bg-zinc-900', 'border-zinc-800', 'text-zinc-400');
        });
        tab.classList.remove('bg-zinc-900', 'border-zinc-800', 'text-zinc-400');
        tab.classList.add('bg-zinc-100', 'text-zinc-950', 'border-zinc-100');

        if (screenSwitchTimer) clearTimeout(screenSwitchTimer);
        screenImg.style.opacity = '0';
        screenSwitchTimer = setTimeout(() => {
          screenImg.src = screenData[target].src;
          if (screenTitle) screenTitle.textContent = screenData[target].title;
          if (screenDesc) screenDesc.textContent = screenData[target].desc;
          screenImg.style.opacity = '1';
          screenSwitchTimer = null;
        }, 150);
      }
    });
  });

  // 5. Panic SOS Modal with Accurate 4-7-8 Breathing Cadence (helpniche.html)
  const panicTriggerBtn = document.getElementById('btn-panic-trigger');
  const panicModal = document.getElementById('panic-sos-modal');
  const panicCloseBtn = document.getElementById('btn-panic-close');
  const breathingCounter = document.getElementById('breathing-phase-text');
  let breathingTimeout = null;

  function closePanicModal() {
    if (!panicModal) return;
    panicModal.classList.add('hidden');
    if (breathingTimeout) {
      clearTimeout(breathingTimeout);
      breathingTimeout = null;
    }
  }

  function startBreathingCycle() {
    const phases = [
      { text: '৪ সেকেন্ড ধীরে শ্বাস নিন...', duration: 4000 },
      { text: '৭ সেকেন্ড শ্বাস ধরে রাখুন...', duration: 7000 },
      { text: '৮ সেকেন্ড ধীরে শ্বাস ছাড়ুন...', duration: 8000 }
    ];
    let step = 0;

    function nextPhase() {
      if (!breathingCounter) return;
      breathingCounter.textContent = phases[step].text;
      const wait = phases[step].duration;
      step = (step + 1) % phases.length;
      breathingTimeout = setTimeout(nextPhase, wait);
    }

    if (breathingTimeout) clearTimeout(breathingTimeout);
    nextPhase();
  }

  if (panicTriggerBtn && panicModal) {
    panicTriggerBtn.addEventListener('click', () => {
      panicModal.classList.remove('hidden');
      startBreathingCycle();
    });
  }

  if (panicCloseBtn && panicModal) {
    panicCloseBtn.addEventListener('click', closePanicModal);
  }

  if (panicModal) {
    panicModal.addEventListener('click', (e) => {
      if (e.target === panicModal) closePanicModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panicModal.classList.contains('hidden')) {
        closePanicModal();
      }
    });
  }

  // 6. FAQ Accordion Toggle
  const faqToggles = document.querySelectorAll('.faq-toggle');
  faqToggles.forEach(toggle => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      const content = toggle.nextElementSibling;
      const icon = toggle.querySelector('.faq-icon');
      const isOpen = !content.classList.contains('hidden');

      document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
      document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('rotate-180'));
      faqToggles.forEach(t => t.setAttribute('aria-expanded', 'false'));

      if (!isOpen) {
        content.classList.remove('hidden');
        if (icon) icon.classList.add('rotate-180');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 7. Hero Single-Phone Scan-Wipe Showcase (index.html)
  const scanBaseImg = document.getElementById('scanner-img-base');
  const scanNextImg = document.getElementById('scanner-img-next');
  const scanBeam = document.getElementById('scanner-beam');
  const scanPills = document.querySelectorAll('.scan-app-pill');

  if (scanBaseImg && scanNextImg && scanBeam) {
    const appSlides = [
      { name: 'Helpniche', src: 'assets/images/screen-home.png' },
      { name: 'NicheMate', src: 'assets/images/screens/screen-nichemate.jpg?v=14' },
      { name: 'NicheMake', src: 'assets/images/screens/nmake-home.jpg?v=18' },
      { name: 'Niche Storage', src: 'assets/images/screens/ns-home.jpg?v=11' },
      { name: 'Niche Player', src: 'assets/images/screens/np-home.jpg' },
      { name: 'Niche Notes', src: 'assets/images/screens/nn-home.jpg?v=15' },
      { name: 'NC Khata', src: 'assets/images/screens/nk-cashbox.jpg?v=17' }
    ];

    appSlides.forEach((slide) => {
      const pre = new Image();
      pre.src = slide.src;
    });

    const HOLD_MS = 3000;
    const SCAN_DURATION_MS = 1250;

    let currentIdx = 0;
    let activeTargetIdx = null;
    let lastProgress = 0;
    let holdTimer = null;
    let animFrameId = null;

    const updatePills = (activeIdx) => {
      scanPills.forEach((pill, i) => {
        const isActive = i === activeIdx;
        pill.classList.toggle('bg-zinc-100', isActive);
        pill.classList.toggle('text-zinc-950', isActive);
        pill.classList.toggle('border-zinc-100', isActive);
        pill.classList.toggle('font-semibold', isActive);

        pill.classList.toggle('bg-zinc-900/80', !isActive);
        pill.classList.toggle('border-zinc-800', !isActive);
        pill.classList.toggle('text-zinc-400', !isActive);
        pill.classList.toggle('font-medium', !isActive);
      });
    };

    const resetScanLayers = (idx) => {
      scanBaseImg.src = appSlides[idx].src;
      scanBaseImg.alt = `${appSlides[idx].name} Interface`;
      scanNextImg.style.clipPath = 'inset(0 0 100% 0)';
      scanNextImg.style.webkitClipPath = 'inset(0 0 100% 0)';
      scanBeam.style.top = '0%';
      scanBeam.style.opacity = '0';
      updatePills(idx);
    };

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const scheduleNext = () => {
      if (holdTimer) clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        const nextIdx = (currentIdx + 1) % appSlides.length;
        runScanTransition(nextIdx);
      }, HOLD_MS);
    };

    const runScanTransition = (targetIdx) => {
      if (animFrameId !== null && targetIdx === activeTargetIdx) {
        return;
      }
      if (holdTimer) clearTimeout(holdTimer);
      if (animFrameId !== null) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
        if (activeTargetIdx !== null && lastProgress >= 0.5) {
          currentIdx = activeTargetIdx;
        }
        activeTargetIdx = null;
        lastProgress = 0;
      }

      if (targetIdx === currentIdx) {
        resetScanLayers(currentIdx);
        scheduleNext();
        return;
      }

      activeTargetIdx = targetIdx;
      lastProgress = 0;

      scanBaseImg.src = appSlides[currentIdx].src;
      scanBaseImg.alt = `${appSlides[currentIdx].name} Interface`;
      scanNextImg.src = appSlides[targetIdx].src;
      scanNextImg.alt = `${appSlides[targetIdx].name} Interface`;

      scanNextImg.style.clipPath = 'inset(0 0 100% 0)';
      scanNextImg.style.webkitClipPath = 'inset(0 0 100% 0)';
      scanBeam.style.top = '0%';
      scanBeam.style.opacity = '0';

      updatePills(targetIdx);

      const startTime = performance.now();

      const step = (now) => {
        const rawT = Math.min((now - startTime) / SCAN_DURATION_MS, 1);
        lastProgress = rawT;
        const eased = easeInOutCubic(rawT);
        const pct = eased * 100;
        const insetBottom = (100 - pct).toFixed(3);

        scanNextImg.style.clipPath = `inset(0 0 ${insetBottom}% 0)`;
        scanNextImg.style.webkitClipPath = `inset(0 0 ${insetBottom}% 0)`;
        scanBeam.style.top = `${pct.toFixed(3)}%`;

        let beamOpacity = 1;
        if (rawT < 0.08) beamOpacity = rawT / 0.08;
        else if (rawT > 0.90) beamOpacity = (1 - rawT) / 0.10;
        scanBeam.style.opacity = String(Math.max(0, Math.min(1, beamOpacity)));

        if (rawT < 1) {
          animFrameId = requestAnimationFrame(step);
        } else {
          currentIdx = targetIdx;
          activeTargetIdx = null;
          lastProgress = 0;
          animFrameId = null;
          resetScanLayers(currentIdx);
          scheduleNext();
        }
      };

      animFrameId = requestAnimationFrame(step);
    };

    scanPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = Number(pill.getAttribute('data-scan-target'));
        if (!Number.isNaN(target) && target >= 0 && target < appSlides.length) {
          runScanTransition(target);
        }
      });
    });

    updatePills(0);
    scheduleNext();
  }

  // 8. Interactive 5-Band EQ Preset Switcher (niche-player.html)
  const eqPresetPills = document.querySelectorAll('.eq-preset-pill');
  const eqBars = document.querySelectorAll('.eq-bar-fill');

  if (eqPresetPills.length > 0 && eqBars.length === 5) {
    eqPresetPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const vals = (pill.getAttribute('data-eq') || '').split(',');
        if (vals.length === 5) {
          eqPresetPills.forEach(p => {
            p.classList.remove('bg-zinc-100', 'text-zinc-950', 'border-zinc-100');
            p.classList.add('bg-zinc-900', 'text-zinc-300', 'border-zinc-800');
          });
          pill.classList.remove('bg-zinc-900', 'text-zinc-300', 'border-zinc-800');
          pill.classList.add('bg-zinc-100', 'text-zinc-950', 'border-zinc-100');

          eqBars.forEach((bar, idx) => {
            bar.style.height = `${vals[idx].trim()}%`;
          });
        }
      });
    });
  }
});
