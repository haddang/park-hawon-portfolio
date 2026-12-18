document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Respect the OS "reduce motion" setting: no smooth scroll, animations finish instantly
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion && typeof gsap !== 'undefined') {
        gsap.globalTimeline.timeScale(1000);
    }
    let coverFieldEnabled = true; // cover letters react to cursor / device tilt (paused during view transitions)

    try {
        // ==========================================================================
        // 1. Lenis Smooth Scroll Configuration
        // ==========================================================================
        let lenis;
        if (typeof Lenis !== 'undefined' && !reduceMotion && !/Android|iPhone|iPad/i.test(navigator.userAgent)) {
            lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
                wheelMultiplier: 1,
                infinite: false
            });

            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }

        // ==========================================================================
        // 2. Custom Letter Drawing & Assembly Entrance Animation (GSAP)
        // ==========================================================================
        const getWrapper = (key) => document.querySelector(`.grid-layout [data-letter="${key}"]`);

        // Custom reveal handler for individual letter animations (Optimized for luxurious feel)
        const revealLetter = (letterWrap, playTimeline, offsetDelay) => {
            const type = letterWrap.getAttribute('data-letter');
            const target = letterWrap.querySelector('.letter') || letterWrap.querySelector('.svg-letter-wrapper') || letterWrap.querySelector('.split-letter');
            if (!target) return;

            if (type === 's' || type === 's2') {
                playTimeline.fromTo(target,
                    { opacity: 0, scale: 0.4, rotation: type === 's' ? -45 : 30 },
                    { opacity: 1, scale: 1, rotation: 0, duration: 0.68, ease: "back.out(1.5)" },
                    offsetDelay
                );
            } else if (type === 'e1' || type === 'e2') {
                const top = target.querySelector('.top-half');
                const bottom = target.querySelector('.bottom-half');
                const dir = type === 'e1' ? 1 : -1;

                // Animate two halves sliding and snapping together in center
                playTimeline.fromTo(top,
                    { x: -20 * dir, y: -10, opacity: 0 },
                    { x: 0, y: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
                    offsetDelay
                );
                playTimeline.fromTo(bottom,
                    { x: 20 * dir, y: 10, opacity: 0 },
                    { x: 0, y: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
                    offsetDelay ? "<" : undefined
                );
            } else if (type === 'f' || type === 'l1' || type === 'l2') {
                const paths = target.querySelectorAll('path');
                paths.forEach((path, pIdx) => {
                    const len = path.getTotalLength();
                    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
                    playTimeline.to(path, {
                        strokeDashoffset: 0,
                        duration: 0.88,
                        ease: "power2.inOut"
                    }, offsetDelay + (pIdx * 0.12));
                });
            } else if (type === 'e3') {
                playTimeline.fromTo(target,
                    { opacity: 0, scaleY: 0 },
                    { opacity: 1, scaleY: 1, duration: 0.6, ease: "power2.out" },
                    offsetDelay
                );
            } else if (type === 'e4') {
                playTimeline.fromTo(target,
                    { opacity: 0, scaleX: 0 },
                    { opacity: 1, scaleX: 1, duration: 0.6, ease: "power2.out" },
                    offsetDelay
                );
            } else if (type === 'o') {
                playTimeline.fromTo(target,
                    { opacity: 0, clipPath: "circle(0% at 50% 50%)" },
                    { opacity: 1, clipPath: "circle(75% at 50% 50%)", duration: 0.72, ease: "power2.out" },
                    offsetDelay
                );
            } else if (type === 'v') {
                playTimeline.fromTo(target,
                    { opacity: 0, y: -20, scale: 0.8 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.5)" },
                    offsetDelay
                );
            } else if (type === 'e5') {
                playTimeline.fromTo(target,
                    { opacity: 0, scale: 0.4, rotation: -30 },
                    { opacity: 1, scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.5)" },
                    offsetDelay
                );
            }
        };

        if (typeof gsap !== 'undefined') {
            const wrappers = document.querySelectorAll('.grid-layout .letter-item');
            const textItems = document.querySelectorAll('.grid-layout .text-item');
            const bubbles = document.querySelectorAll('.grid-layout .speech-bubble');

            gsap.set(textItems, { opacity: 0, y: 15 });
            gsap.set(bubbles, { opacity: 0, scale: 0 });
            gsap.set('.site-header', { opacity: 0, y: -15 });

            const seeKeys = ['s', 'e1', 'e2'];
            const feelKeys = ['f', 'e3', 'e4', 'l1'];
            const solveKeys = ['s2', 'o', 'l2', 'v', 'e5'];

            const entranceTimeline = gsap.timeline();

            // Row 1: SEE reveals sequentially
            seeKeys.forEach((key, idx) => {
                const wrap = getWrapper(key);
                if (wrap) revealLetter(wrap, entranceTimeline, idx === 0 ? 0.3 : ">-0.45");
            });

            // Row 2: FEEL reveals sequentially (continuing the waterfall flow)
            feelKeys.forEach((key, idx) => {
                const wrap = getWrapper(key);
                if (wrap) revealLetter(wrap, entranceTimeline, ">-0.45");
            });

            // Row 3: SOLVE reveals sequentially
            solveKeys.forEach((key, idx) => {
                const wrap = getWrapper(key);
                if (wrap) revealLetter(wrap, entranceTimeline, ">-0.45");
            });

            // 4. Header and description text modules fade in immediately after letters are constructed
            entranceTimeline
                .to('.site-header', { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, ">+0.1")
                .to(textItems, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }, "-=0.3");

            // 5. Bubble 1: Sleek minimalist scale-pop from bottom-left tail tip (Origin: 25px bottom)
            entranceTimeline.fromTo('#aboutBubble',
                { opacity: 0, scale: 0.8, y: 10, transformOrigin: "25px bottom" },
                { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.2)" },
                ">+0.15"
            );

            // 6. Bubble 2: Sleek minimalist scale-pop from bottom-right tail tip (Origin: left bottom)
            entranceTimeline.fromTo('#portfolioBubble',
                { opacity: 0, scale: 0.8, y: 10, transformOrigin: "calc(100% - 25px) bottom" },
                { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.2)" },
                ">+0.15"
            )
                .add(() => {
                    // Speech bubble interactive scaling on hover (JS handled to prevent CSS conflicts)
                    const bubbles = document.querySelectorAll('.grid-layout .speech-bubble');
                    bubbles.forEach(bubble => {
                        bubble.addEventListener('mouseenter', () => {
                            gsap.to(bubble, { scale: 1.04, duration: 0.25, ease: "power2.out", overwrite: "auto" });
                        });
                        bubble.addEventListener('mouseleave', () => {
                            gsap.to(bubble, { scale: 1, duration: 0.35, ease: "power2.out", overwrite: "auto" });
                        });
                    });

                    // Start the erratic organic glitch schedule once everything is settled
                    setTimeout(triggerRandomGlitch, 1000);

                    // ---------------------------------------------------------------
                    // Letter Free-Drag: activate after entrance animation completes
                    // ---------------------------------------------------------------
                    const gridLayout = document.querySelector('.grid-layout');
                    const letterItems = document.querySelectorAll('.grid-layout .letter-item');

                    letterItems.forEach(item => {
                        let dragging = false;
                        let startMouseX = 0, startMouseY = 0;
                        let startLeft = 0, startTop = 0;

                        item.style.cursor = 'grab';

                        item.addEventListener('mousedown', (e) => {
                            e.preventDefault();
                            dragging = true;
                            item.classList.add('is-dragging');
                            item.style.cursor = 'grabbing';
                            item.style.zIndex = '200';

                            // Snapshot current pixel position from percentage/CSS
                            const rect = item.getBoundingClientRect();
                            const gridRect = gridLayout.getBoundingClientRect();

                            // Flush any GSAP transforms into absolute position so drag starts cleanly
                            const gsapX = gsap.getProperty(item, 'x') || 0;
                            const gsapY = gsap.getProperty(item, 'y') || 0;
                            gsap.set(item, { x: 0, y: 0, clearProps: 'transform' });

                            startLeft = rect.left - gridRect.left + gsapX;
                            startTop = rect.top - gridRect.top + gsapY;

                            item.style.left = startLeft + 'px';
                            item.style.top = startTop + 'px';

                            startMouseX = e.clientX;
                            startMouseY = e.clientY;

                            const onMove = (ev) => {
                                if (!dragging) return;
                                const dx = ev.clientX - startMouseX;
                                const dy = ev.clientY - startMouseY;

                                // Constrain inside grid bounds
                                const maxLeft = gridLayout.offsetWidth - item.offsetWidth;
                                const maxTop = gridLayout.offsetHeight - item.offsetHeight;
                                const newLeft = Math.max(0, Math.min(startLeft + dx, maxLeft));
                                const newTop = Math.max(0, Math.min(startTop + dy, maxTop));

                                item.style.left = newLeft + 'px';
                                item.style.top = newTop + 'px';
                            };

                            const onUp = () => {
                                dragging = false;
                                item.classList.remove('is-dragging');
                                item.style.cursor = 'grab';
                                item.style.zIndex = '';

                                // Tiny elastic bounce on drop
                                gsap.fromTo(item,
                                    { scale: 1.06 },
                                    { scale: 1, duration: 0.5, ease: 'elastic.out(1.1, 0.55)' }
                                );

                                window.removeEventListener('mousemove', onMove);
                                window.removeEventListener('mouseup', onUp);
                            };

                            window.addEventListener('mousemove', onMove);
                            window.addEventListener('mouseup', onUp);
                        });

                        // Touch support
                        item.addEventListener('touchstart', (e) => {
                            const touch = e.touches[0];
                            dragging = true;
                            item.classList.add('is-dragging');
                            item.style.zIndex = '200';

                            const rect = item.getBoundingClientRect();
                            const gridRect = gridLayout.getBoundingClientRect();
                            const gsapX = gsap.getProperty(item, 'x') || 0;
                            const gsapY = gsap.getProperty(item, 'y') || 0;
                            gsap.set(item, { x: 0, y: 0, clearProps: 'transform' });

                            startLeft = rect.left - gridRect.left + gsapX;
                            startTop = rect.top - gridRect.top + gsapY;
                            item.style.left = startLeft + 'px';
                            item.style.top = startTop + 'px';

                            startMouseX = touch.clientX;
                            startMouseY = touch.clientY;

                            const onTouchMove = (ev) => {
                                ev.preventDefault();
                                const t = ev.touches[0];
                                const dx = t.clientX - startMouseX;
                                const dy = t.clientY - startMouseY;
                                const maxLeft = gridLayout.offsetWidth - item.offsetWidth;
                                const maxTop = gridLayout.offsetHeight - item.offsetHeight;
                                item.style.left = Math.max(0, Math.min(startLeft + dx, maxLeft)) + 'px';
                                item.style.top = Math.max(0, Math.min(startTop + dy, maxTop)) + 'px';
                            };

                            const onTouchEnd = () => {
                                dragging = false;
                                item.classList.remove('is-dragging');
                                item.style.zIndex = '';
                                gsap.fromTo(item,
                                    { scale: 1.06 },
                                    { scale: 1, duration: 0.5, ease: 'elastic.out(1.1, 0.55)' }
                                );
                                item.removeEventListener('touchmove', onTouchMove);
                                item.removeEventListener('touchend', onTouchEnd);
                            };

                            item.addEventListener('touchmove', onTouchMove, { passive: false });
                            item.addEventListener('touchend', onTouchEnd);
                        }, { passive: true });
                    });
                });
        }

        // ==========================================================================
        // 2b. Erratic Letter Glitch / Spontaneous Interaction Loop (Legibility-Safe)
        // ==========================================================================
        const triggerRandomGlitch = () => {
            const isCoverActive = document.getElementById('coverView').classList.contains('active');
            if (!isCoverActive) {
                // Suspend loop if user toggles to workspace view
                setTimeout(triggerRandomGlitch, 1500);
                return;
            }

            const wrappers = document.querySelectorAll('.grid-layout .letter-item');
            const activeWrappers = Array.from(wrappers).filter(item => !item.classList.contains('is-hovered') && !item.classList.contains('is-dragging'));
            if (activeWrappers.length === 0) {
                setTimeout(triggerRandomGlitch, 800);
                return;
            }

            // Pick a random un-hovered letter to trigger a micro-interaction
            const randomItem = activeWrappers[Math.floor(Math.random() * activeWrappers.length)];
            const target = randomItem.querySelector('.letter') || randomItem.querySelector('.svg-letter-wrapper') || randomItem.querySelector('.split-letter');

            if (target) {
                const type = randomItem.getAttribute('data-letter');

                if (type === 'f' || type === 'l1' || type === 'l2') {
                    // Calligraphic Erase-and-Write loop (Erase in reverse, then redraw)
                    const paths = target.querySelectorAll('path');
                    const drawTimeline = gsap.timeline();

                    // 1. Sequential Erase (Reverse draw)
                    paths.forEach((path, pIdx) => {
                        const len = path.getTotalLength();
                        gsap.set(path, { strokeDasharray: len });
                        drawTimeline.to(path, {
                            strokeDashoffset: len,
                            duration: 0.4,
                            ease: "power2.in"
                        }, pIdx * 0.1);
                    });

                    // 2. Sequential Redraw (Forward draw)
                    paths.forEach((path, pIdx) => {
                        drawTimeline.to(path, {
                            strokeDashoffset: 0,
                            duration: 0.55,
                            ease: "power2.out"
                        }, pIdx === 0 ? ">+0.12" : ">-0.38");
                    });
                } else {
                    const animType = Math.floor(Math.random() * 4); // 4 custom interactive presets for sans-serifs

                    if (animType === 0) {
                        // Preset 1: Elastic Spin & Return
                        gsap.fromTo(target,
                            { rotation: 0 },
                            { rotation: Math.random() > 0.5 ? 360 : -360, duration: 0.95, ease: "elastic.out(1, 0.45)", clearProps: "rotation" }
                        );
                    } else if (animType === 1) {
                        // Preset 2: Squash & Stretch Bounce
                        const squashTimeline = gsap.timeline();
                        squashTimeline
                            .to(target, { scaleY: 0.62, scaleX: 1.25, duration: 0.15, ease: "power2.out" })
                            .to(target, { scaleY: 1.15, scaleX: 0.85, duration: 0.15, ease: "power2.inOut" })
                            .to(target, { scaleY: 1, scaleX: 1, duration: 0.5, ease: "elastic.out(1.2, 0.45)", clearProps: "scaleX,scaleY" });
                    } else if (animType === 2) {
                        // Preset 3: Split-letter drift (e1/e2) or Quick positional nudge (others)
                        if (type === 'e1' || type === 'e2') {
                            const top = target.querySelector('.top-half');
                            const bottom = target.querySelector('.bottom-half');
                            const splitTimeline = gsap.timeline();
                            splitTimeline
                                .to(top, { y: -8, duration: 0.15, ease: "power2.out" })
                                .to(bottom, { y: 8, duration: 0.15, ease: "power2.out" }, "<")
                                .to([top, bottom], { y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)", clearProps: "y" });
                        } else {
                            const nudgeTimeline = gsap.timeline();
                            nudgeTimeline
                                .to(target, { x: 8, y: -4, duration: 0.15, ease: "power2.out" })
                                .to(target, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1.1, 0.4)", clearProps: "x,y" });
                        }
                    } else if (animType === 3) {
                        // Preset 4: Soft Scale Pop
                        gsap.fromTo(target,
                            { scale: 1 },
                            { scale: 1.2, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.inOut", clearProps: "scale" }
                        );
                    }
                }
            }

            // Schedule the next erratic action (random interval between 1.0s and 2.2s for higher activity)
            setTimeout(triggerRandomGlitch, 1000 + Math.random() * 1200);
        };

        // ==========================================================================
        // 3. View Switching: Cover View vs Workspace View
        // ==========================================================================
        const viewToggle = document.getElementById('viewToggle');
        const coverView = document.getElementById('coverView');
        const workspaceView = document.getElementById('workspaceView');

        if (viewToggle && coverView && workspaceView) {
            const switchView = () => {
                const isCoverActive = coverView.classList.contains('active');
                const activeLabel = viewToggle.querySelector('.btn-label-active');
                const inactiveLabel = viewToggle.querySelector('.btn-label-inactive');

                if (isCoverActive) {
                    // Transition to Workspace View
                    coverView.classList.remove('active');
                    workspaceView.classList.add('active');

                    if (activeLabel && inactiveLabel) {
                        activeLabel.textContent = 'WORKSPACE';
                        inactiveLabel.textContent = 'COVER';
                    }

                    // Animate card entries in workspace
                    if (typeof gsap !== 'undefined') {
                        gsap.fromTo('.feed-filter-bar',
                            { opacity: 0, y: -20 },
                            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.1 }
                        );
                        gsap.fromTo('.feed-card',
                            { opacity: 0, scale: 0.95, y: 30 },
                            { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power3.out", delay: 0.2 }
                        );
                    }
                } else {
                    // Transition to Cover Editorial View
                    workspaceView.classList.remove('active');
                    coverView.classList.add('active');

                    if (activeLabel && inactiveLabel) {
                        activeLabel.textContent = 'COVER';
                        inactiveLabel.textContent = 'WORKSPACE';
                    }
                }
            };

            // Cover letters scatter away before the workspace appears, and fall back into place on return
            const coverPieces = () => gsap.utils.toArray('.grid-layout .letter-item, .grid-layout .text-item, .grid-layout .bubble-item');
            let viewSwitching = false;
            let coverScattered = false;

            viewToggle.addEventListener('click', () => {
                if (viewSwitching) return;
                const goingToWorkspace = coverView.classList.contains('active');
                const canAnimate = typeof gsap !== 'undefined' && !reduceMotion;

                if (goingToWorkspace && canAnimate) {
                    viewSwitching = true;
                    coverFieldEnabled = false;
                    const pieces = coverPieces();
                    gsap.killTweensOf(pieces);
                    gsap.to(pieces, {
                        x: () => gsap.utils.random(-160, 160),
                        y: () => gsap.utils.random(120, 340),
                        rotation: () => gsap.utils.random(-70, 70),
                        opacity: 0,
                        duration: 0.55,
                        ease: 'power3.in',
                        stagger: { each: 0.025, from: 'random' },
                        onComplete: () => {
                            coverScattered = true;
                            viewSwitching = false;
                            switchView();
                        }
                    });
                    return;
                }

                switchView();

                if (!goingToWorkspace && canAnimate && coverScattered) {
                    coverScattered = false;
                    const pieces = coverPieces();
                    gsap.to(pieces, {
                        x: 0, y: 0, rotation: 0, opacity: 1,
                        duration: 0.9,
                        ease: 'elastic.out(1, 0.75)',
                        stagger: { each: 0.03, from: 'random' },
                        delay: 0.15,
                        clearProps: 'transform,opacity',
                        onComplete: () => { coverFieldEnabled = true; }
                    });
                }
            });
        }

        // Logo & Portfolio button hooks
        const navLogo = document.getElementById('navLogo');
        if (navLogo) {
            navLogo.addEventListener('click', (e) => {
                e.preventDefault();
                if (coverView && !coverView.classList.contains('active') && viewToggle) {
                    viewToggle.click();
                }
            });
        }

        const navPortfolio = document.getElementById('navPortfolio');
        if (navPortfolio) {
            navPortfolio.addEventListener('click', () => {
                if (coverView && !coverView.classList.contains('active') && viewToggle) {
                    viewToggle.click();
                }
                if (coverView && coverView.classList.contains('active') && viewToggle) {
                    viewToggle.click();
                }
            });
        }

        const portfolioBubble = document.getElementById('portfolioBubble');
        if (portfolioBubble) {
            portfolioBubble.addEventListener('click', () => {
                if (viewToggle) viewToggle.click();
            });
        }

        // ==========================================================================
        // 4. Behance Project Feed Core Configuration
        // ==========================================================================
        // (Drag and physics components discarded for editorial grid feed standard)

        // ==========================================================================
        // 5. Letter Magnet Attraction Logic (Editorial Cover)
        // ==========================================================================
        const letterItems = document.querySelectorAll('.letter-item');

        letterItems.forEach(item => {
            const target = item.querySelector('.letter') || item.querySelector('.svg-letter-wrapper') || item.querySelector('.split-letter');
            if (!target) return;

            item.addEventListener('mousemove', (e) => {
                if (item.classList.contains('is-dragging')) return;
                item.classList.add('is-hovered');

                const rect = item.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                const gapX = e.clientX - centerX;
                const gapY = e.clientY - centerY;

                const magneticStrength = 0.35;
                const pullX = gapX * magneticStrength;
                const pullY = gapY * magneticStrength;

                // Extremely fluid, damped tracking tween
                gsap.to(target, {
                    x: pullX,
                    y: pullY,
                    duration: 0.3,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            });

            item.addEventListener('mouseleave', () => {
                if (item.classList.contains('is-dragging')) return;
                item.classList.remove('is-hovered');

                // Tactile elastic spring back on mouse release
                gsap.to(target, {
                    x: 0,
                    y: 0,
                    duration: 0.65,
                    ease: "elastic.out(1.1, 0.6)",
                    overwrite: "auto"
                });
            });
        });

        // ==========================================================================
        // 6. Project data (projects.js) → feed cards + overlay data
        // ==========================================================================
        const projectList = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

        // Expand { type: 'sequence' } shorthand into individual image entries
        const expandMedia = (media) => {
            const out = [];
            (media || []).forEach(asset => {
                if (asset.type === 'sequence') {
                    for (let n = asset.from; n <= asset.to; n++) {
                        out.push({ type: 'image', src: asset.pattern.replace('{n}', String(n).padStart(asset.pad || 1, '0')) });
                    }
                } else {
                    out.push(asset);
                }
            });
            return out;
        };

        // 'YYYY.MM - YYYY.MM' → sortable numbers (end, start)
        const periodKey = (period) => {
            const parts = String(period || '').match(/\d{4}\.\d{1,2}/g) || [];
            const toNum = (s) => { const [y, m] = s.split('.'); return Number(y) * 100 + Number(m); };
            const start = parts.length ? toNum(parts[0]) : 0;
            const end = parts.length ? toNum(parts[parts.length - 1]) : 0;
            return { start, end };
        };

        // Most recent first: by end date, then by start date (stable for ties)
        const sortedProjects = projectList
            .map((p, i) => ({ p, i, k: periodKey(p.period) }))
            .sort((a, b) => (b.k.end - a.k.end) || (b.k.start - a.k.start) || (a.i - b.i))
            .map(x => x.p);

        const projectData = {};
        sortedProjects.forEach(p => {
            projectData[p.id] = Object.assign({}, p, { media: expandMedia(p.media) });
        });

        const escapeHtml = (s) => String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

        const feedGrid = document.querySelector('.feed-grid');
        if (feedGrid) {
            feedGrid.innerHTML = sortedProjects.map(p => `
                <div class="feed-card" data-project="${escapeHtml(p.id)}" data-category="${escapeHtml((p.category || []).join(' '))}" data-cursor="VIEW" tabindex="0" role="button" aria-label="${escapeHtml((p.cardTitle || p.title) + ' — ' + (p.cardSubtitle || p.indicator || ''))}">
                    <div class="feed-card-image-wrap">
                        <img src="${escapeHtml(p.thumbSmall || p.thumb)}" decoding="async" alt="${escapeHtml(p.thumbAlt || p.cardTitle || p.title)}" class="feed-card-img" loading="lazy">
                        <div class="feed-card-overlay">
                            <span class="feed-card-overlay-btn">VIEW CASE</span>
                        </div>
                    </div>
                    <div class="feed-card-info">
                        <div class="feed-card-meta">
                            <h3 class="feed-card-title">${escapeHtml(p.cardTitle || p.title)}</h3>
                            <span class="feed-card-category">${escapeHtml(p.cardSubtitle || p.indicator)}</span>
                        </div>
                        <div class="feed-card-tools">
                            ${(p.tools || []).map(t => `<span class="tool-tag">${escapeHtml(t)}</span>`).join('')}
                        </div>
                    </div>
                </div>`).join('');
        }

        // Connect clicks on project cards directly to open project detail
        const feedCards = document.querySelectorAll('.feed-card');
        const filterBtns = document.querySelectorAll('.filter-btn');

        let lastFocusedCard = null;

        // Speech bubbles are <div role="button">: let Enter/Space activate them like real buttons
        document.querySelectorAll('.speech-bubble[role="button"]').forEach(el => {
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    el.click();
                }
            });
        });

        feedCards.forEach(card => {
            const open = () => {
                lastFocusedCard = card;
                openProject(card.getAttribute('data-project'), { sourceCard: card });
            };
            card.addEventListener('click', open);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open();
                }
            });
        });

        // Filter: cards that stay slide to their new spot (FLIP), leaving cards shrink away, new ones rise in
        let filterBusy = false;
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('active') || filterBusy) return;

                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterVal = btn.getAttribute('data-filter');
                const matches = (card) => filterVal === 'all' || card.getAttribute('data-category').split(' ').includes(filterVal);
                const cards = Array.from(feedCards);
                const isShown = (card) => card.style.display !== 'none';
                const applyLayout = () => cards.forEach(card => { card.style.display = matches(card) ? '' : 'none'; });

                if (typeof gsap === 'undefined' || reduceMotion) {
                    applyLayout();
                    return;
                }

                const leaving = cards.filter(c => isShown(c) && !matches(c));
                const staying = cards.filter(c => isShown(c) && matches(c));
                const entering = cards.filter(c => !isShown(c) && matches(c));

                filterBusy = true;
                gsap.killTweensOf(cards);
                cards.forEach(c => c.classList.add('is-animating'));
                const first = new Map(staying.map(c => [c, c.getBoundingClientRect()]));

                const relayout = () => {
                    applyLayout();
                    gsap.set(leaving, { clearProps: 'opacity,transform' });

                    staying.forEach(card => {
                        const a = first.get(card);
                        const b = card.getBoundingClientRect();
                        const dx = a.left - b.left;
                        const dy = a.top - b.top;
                        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
                            gsap.fromTo(card, { x: dx, y: dy }, { x: 0, y: 0, duration: 0.7, ease: 'power3.inOut', clearProps: 'transform' });
                        }
                    });

                    if (entering.length) {
                        gsap.fromTo(entering,
                            { opacity: 0, scale: 0.9, y: 24 },
                            { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.05, delay: 0.2, clearProps: 'opacity,transform' });
                    }

                    gsap.delayedCall(0.9, () => {
                        cards.forEach(c => c.classList.remove('is-animating'));
                        filterBusy = false;
                    });
                };

                if (leaving.length) {
                    gsap.to(leaving, { opacity: 0, scale: 0.88, duration: 0.22, ease: 'power2.in', stagger: 0.02, onComplete: relayout });
                } else {
                    relayout();
                }
            });
        });

        // Helper to construct dynamic media cards with filename tag captions
        function createMediaElement(asset, projectTitle, isHero) {
            const card = document.createElement('div');
            card.className = 'media-item-card';

            let el;
            if (asset.type === 'image') {
                el = document.createElement('img');
                el.src = asset.src;
                el.alt = projectTitle;
                el.className = 'proj-gallery-img';
                el.loading = 'lazy';
            } else if (asset.type === 'video') {
                el = document.createElement('video');
                el.src = asset.src;
                el.className = 'proj-gallery-video';
                el.controls = true;
                el.playsInline = true;
                el.preload = 'metadata';
            } else if (asset.type === 'pdf') {
                el = document.createElement('iframe');
                el.src = asset.src;
                el.className = 'proj-gallery-pdf';
                el.setAttribute('title', projectTitle + ' Document PDF');
            }

            card.appendChild(el);

            // Add fine typography caption metadata at the bottom
            const caption = document.createElement('span');
            caption.className = 'media-caption-tag';

            // Decoded file name for exhibition aesthetic
            const filename = asset.src.split('/').pop();
            const decodedFilename = decodeURIComponent(filename);
            caption.textContent = isHero ? `KEY VISUAL // ${decodedFilename}` : `EXHIBIT // ${decodedFilename}`;

            card.appendChild(caption);
            return card;
        }

        function openProject(projectKey, opts) {
            const data = projectData[projectKey];
            if (!data) return;
            opts = opts || {};
            const wasOpen = document.body.classList.contains('project-open');

            // Reflect the open project in the URL so it can be shared and the back button closes it.
            // state.depth = how many #project entries this session has stacked (used to close in one step).
            if (!opts.fromHistory && projectFromHash() !== projectKey) {
                pushDepth += 1;
                history.pushState({ project: projectKey, depth: pushDepth }, '', '#' + encodeURIComponent(projectKey));
            }

            // Update indicator badge
            const indicatorEl = document.getElementById('projectIndicator');
            if (indicatorEl) indicatorEl.textContent = data.indicator;

            const scrollContainer = document.getElementById('projectScrollContainer');
            if (!scrollContainer) return;
            scrollContainer.scrollTop = 0;

            // Build one media element (hero = first item: load immediately; others: lazy)
            const mediaHtml = (asset, isHero) => {
                const src = escapeHtml(asset.src);
                const alt = escapeHtml(data.title);
                if (asset.type === 'image') {
                    return isHero
                        ? `<img src="${src}" alt="${alt}" class="proj-gallery-img" style="width:100%; border: none;" decoding="async" fetchpriority="high">`
                        : `<img src="${src}" alt="${alt}" class="proj-gallery-img" style="width:100%; display:block;" loading="lazy" decoding="async">`;
                } else if (asset.type === 'video') {
                    const poster = asset.poster ? ` poster="${escapeHtml(asset.poster)}"` : '';
                    return `<video src="${src}"${poster} class="proj-gallery-video" style="width:100%;" controls playsinline preload="${isHero ? 'metadata' : 'none'}"></video>`;
                } else if (asset.type === 'pdf') {
                    return `<iframe src="${src}" class="proj-gallery-pdf" style="width:100%; height:85vh;" title="${alt}" loading="lazy"></iframe>`;
                }
                return '';
            };

            // 1. Hero (first media item)
            const thumbnailHtml = (data.media && data.media.length > 0) ? mediaHtml(data.media[0], true) : '';

            // 2. Remaining media items
            let mediaItemsHtml = '';
            (data.media || []).slice(1).forEach(asset => {
                mediaItemsHtml += `
                        <div class="media-item-card" style="width: 100%;">
                            ${mediaHtml(asset, false)}
                        </div>
                    `;
            });

            const getToolIconHtml = (tool) => {
                if (tool === 'Ps') {
                    return `<span class="proj-meta-tool tool-ps" title="Adobe Photoshop">Ps</span>`;
                } else if (tool === 'Ai') {
                    return `<span class="proj-meta-tool tool-ai" title="Adobe Illustrator">Ai</span>`;
                } else if (tool === 'Ae') {
                    return `<span class="proj-meta-tool tool-ae" title="Adobe After Effects">Ae</span>`;
                } else if (tool === 'Pr') {
                    return `<span class="proj-meta-tool tool-pr" title="Adobe Premiere Pro">Pr</span>`;
                } else if (tool === 'Vs') {
                    return `<span class="proj-meta-tool tool-vs" title="Visual Studio Code">Vs</span>`;
                } else if (tool === 'Id') {
                    return `<span class="proj-meta-tool tool-id" title="Adobe InDesign">Id</span>`;
                } else if (tool === 'Figma') {
                    return `
                        <span class="proj-meta-tool tool-figma" title="Figma">
                            <svg viewBox="0 0 8 12" fill="none" style="width: 10px; height: 14px; display: inline-block; vertical-align: middle;">
                                <path d="M2 12C0.9 12 0 11.1 0 10C0 8.9 0.9 8 2 8H4V12H2ZM2 8C0.9 8 0 7.1 0 6C0 4.9 0.9 4 2 4H4V8H2ZM2 4C0.9 4 0 3.1 0 2C0 0.9 0.9 0 2 0C3.1 0 4 0.9 4 2V4H2ZM6 8C4.9 8 4 7.1 4 6C4 4.9 4.9 4 6 4C7.1 4 8 4.9 8 6C8 7.1 7.1 8 6 8ZM6 4C4.9 4 4 3.1 4 2C4 0.9 4.9 0 6 0C7.1 0 8 0.9 8 2C8 3.1 7.1 4 6 4Z" fill="currentColor"/>
                            </svg>
                        </span>
                    `;
                }
                return `<span class="proj-meta-tool" title="${tool}">${tool}</span>`;
            };

            const toolsHtml = data.tools ? data.tools.map(t => getToolIconHtml(t)).join('') : '';

            const html = `
            <!-- Top Header Area: Title & Description -->
            <section class="proj-section overview-section" style="min-height: auto !important; display: block !important; padding-top: 5.2rem; padding-bottom: 3rem;">
                <div style="max-width: 1000px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.8rem;">
                    <h1 class="proj-title font-sans" style="font-size: clamp(2.2rem, 4.5vw, 3.2rem); font-weight: 900; line-height: 1.1; letter-spacing: -1.5px; margin: 0; text-transform: uppercase; color: #111;">
                        ${data.title}
                    </h1>
                    
                    <p style="font-size: 1.15rem; line-height: 1.65; color: #333; margin: 0; word-break: keep-all; font-weight: 500; max-width: 850px;">
                        ${data.overview}
                    </p>

                    <!-- Unified Project Meta Grid -->
                    <div class="proj-details-meta-grid">
                        <div class="proj-meta-item">
                            <span class="proj-meta-lbl">PERIOD</span>
                            <span class="proj-meta-val">${data.period || data.year}</span>
                        </div>
                        <div class="proj-meta-item">
                            <span class="proj-meta-lbl">ROLE</span>
                            <span class="proj-meta-val">${data.role || 'Visual Design'}</span>
                        </div>
                        <div class="proj-meta-item">
                            <span class="proj-meta-lbl">PROGRAMS</span>
                            <div class="proj-meta-tools-wrap">
                                ${toolsHtml}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Thumbnail directly below description with border-bottom divider -->
            <section class="proj-section media-section hero-section" style="padding-top: 0; padding-bottom: 3.5rem; border-bottom: 1px solid rgba(17, 17, 17, 0.12);">
                <div style="max-width: 1000px; margin: 0 auto; width: 100%;">
                    <div class="media-item-card hero-media" style="width: 100%;">
                        ${thumbnailHtml}
                    </div>
                </div>
            </section>

            <!-- Scrollable showcase (Remaining items stacked flush) -->
            ${mediaItemsHtml ? `
            <section class="proj-section media-section" style="padding-top: 4.5rem; padding-bottom: 6rem;">
                <div class="blog-media-list no-gap-gallery" style="max-width: 1000px; margin: 0 auto; width: 100%;">
                    ${mediaItemsHtml}
                </div>
            </section>
            ` : ''}

            ${nextProjectHtml(projectKey)}
            `;

            scrollContainer.innerHTML = html;
            currentProjectKey = projectKey;
            setupProjectExtras(projectKey);
            if (window.__cursorReset) window.__cursorReset();

            // Play the overlay opening animation
            const overlay = document.getElementById('projectOverlay');
            if (!overlay) return;

            document.body.classList.add('project-open');
            if (lenis) lenis.stop();

            // Move keyboard focus into the overlay
            const closeBtnEl = document.getElementById('closeProjectBtn');
            if (closeBtnEl) setTimeout(() => closeBtnEl.focus({ preventScroll: true }), 50);

            if (typeof gsap === 'undefined' || reduceMotion) {
                overlay.style.display = 'block';
                overlay.style.opacity = '1';
                overlay.style.transform = 'none';
                overlay.style.pointerEvents = 'auto';
                return;
            }

            // Already open (NEXT PROJECT / back-forward between projects): just swap the content
            if (wasOpen) {
                gsap.fromTo(scrollContainer, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'opacity,transform' });
                return;
            }

            gsap.killTweensOf(overlay);
            const sourceImg = opts.sourceCard ? opts.sourceCard.querySelector('.feed-card-img') : null;
            const heroBox = scrollContainer.querySelector('.hero-media');

            if (sourceImg && heroBox && isInViewport(sourceImg)) {
                // Shared-element transition: the card thumbnail grows into the hero media
                gsap.set(overlay, { display: 'block', opacity: 0, scale: 1, y: 0, pointerEvents: 'auto' });
                heroBox.style.visibility = 'hidden';
                const clone = makeMorphClone(sourceImg.currentSrc || sourceImg.src, sourceImg.getBoundingClientRect(), 6);

                const tl = gsap.timeline();
                tl.to(overlay, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 0.1)
                    .from(overlay.querySelectorAll('.overview-section > div > *'), { opacity: 0, y: 30, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, 0.25)
                    .from(overlay.querySelectorAll('.media-section:not(.hero-section), .next-project'), { opacity: 0, y: 40, duration: 0.6, ease: 'power3.out' }, 0.5);

                waitForMedia(heroBox.firstElementChild, 450).then(() => {
                    const to = heroBox.getBoundingClientRect();
                    const from = clone.getBoundingClientRect();
                    const height = to.height > 20 ? to.height : to.width * (from.height / from.width);
                    gsap.to(clone, {
                        left: to.left, top: to.top, width: to.width, height: height, borderRadius: 0,
                        duration: 0.8, ease: 'power3.inOut',
                        onComplete: () => {
                            heroBox.style.visibility = '';
                            gsap.to(clone, { opacity: 0, duration: 0.3, ease: 'power1.out', onComplete: () => clone.remove() });
                        }
                    });
                });
                return;
            }

            // Fallback (opened from URL / no visible card): rise-in
            gsap.set(overlay, { display: 'block', opacity: 0 });
            const tl = gsap.timeline();
            tl.to(overlay, {
                opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power4.out",
                onStart: () => { overlay.style.pointerEvents = 'auto'; }
            })
                .from(overlay.querySelectorAll('.proj-title'), { opacity: 0, y: 40, duration: 0.6, ease: "power3.out" }, "-=0.45")
                .from(overlay.querySelectorAll('.overview-section, .media-section'), { opacity: 0, y: 30, duration: 0.5, stagger: 0.1, ease: "power3.out" }, "-=0.3");
        }

        // ---- Overlay helpers ------------------------------------------------------
        let pushDepth = 0;            // #project history entries this session has stacked
        let currentProjectKey = null;

        function isInViewport(el) {
            if (!el || !el.offsetParent && getComputedStyle(el).position !== 'fixed') return false;
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
        }

        function makeMorphClone(src, rect, radius) {
            const clone = document.createElement('img');
            clone.src = src;
            clone.alt = '';
            clone.className = 'morph-clone';
            Object.assign(clone.style, {
                left: rect.left + 'px', top: rect.top + 'px',
                width: rect.width + 'px', height: rect.height + 'px',
                borderRadius: radius + 'px'
            });
            document.body.appendChild(clone);
            return clone;
        }

        // Resolve when an <img>/<video> knows its size (or after a timeout)
        function waitForMedia(el, timeout) {
            return new Promise(resolve => {
                if (!el) return resolve();
                const ready = el.tagName === 'IMG' ? (el.complete && el.naturalWidth > 0) : (el.tagName === 'VIDEO' ? el.readyState >= 1 : true);
                if (ready) return resolve();
                const done = () => { clearTimeout(timer); resolve(); };
                const timer = setTimeout(done, timeout);
                el.addEventListener(el.tagName === 'VIDEO' ? 'loadedmetadata' : 'load', done, { once: true });
                el.addEventListener('error', done, { once: true });
            });
        }

        // "NEXT PROJECT" footer (wraps around to the first project)
        function nextProjectKey(key) {
            const idx = sortedProjects.findIndex(p => p.id === key);
            return sortedProjects[(idx + 1) % sortedProjects.length].id;
        }

        function nextProjectHtml(key) {
            if (sortedProjects.length < 2) return '';
            const next = projectData[nextProjectKey(key)];
            return `
            <section class="next-project" data-next="${escapeHtml(next.id)}" data-cursor="NEXT" role="button" tabindex="0" aria-label="Next project: ${escapeHtml(next.cardTitle || next.title)}">
                <span class="next-label">NEXT PROJECT</span>
                <div class="next-row">
                    <h2 class="next-title">${escapeHtml(next.cardTitle || next.title)}</h2>
                    <div class="next-thumb"><img src="${escapeHtml(next.thumbSmall || next.thumb)}" alt="" loading="lazy" decoding="async"></div>
                </div>
                <div class="next-pull" aria-hidden="true"><span class="next-pull-bar"></span></div>
                <span class="next-hint next-hint-wheel">계속 스크롤하면 다음 작업으로 넘어가요</span>
                <span class="next-hint next-hint-tap">탭해서 다음 작업 보기</span>
            </section>`;
        }

        // Page counter + progress bar in the overlay header
        const overlayHeader = document.querySelector('#projectOverlay .overlay-header');
        const progressBar = document.createElement('div');
        progressBar.className = 'proj-progress';
        progressBar.innerHTML = '<span class="proj-progress-fill"></span>';
        const counterEl = document.createElement('span');
        counterEl.className = 'proj-counter';
        counterEl.setAttribute('aria-hidden', 'true');
        if (overlayHeader) {
            overlayHeader.appendChild(progressBar);
            const indicator = document.getElementById('projectIndicator');
            if (indicator) indicator.insertAdjacentElement('afterend', counterEl);
        }
        const progressFill = progressBar.querySelector('.proj-progress-fill');
        const projectScroller = document.getElementById('projectScrollContainer');
        let progressTicking = false;

        function updateProjectProgress() {
            progressTicking = false;
            if (!projectScroller) return;
            const max = projectScroller.scrollHeight - projectScroller.clientHeight;
            const ratio = max > 0 ? projectScroller.scrollTop / max : 0;
            progressFill.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;

            const items = projectScroller.querySelectorAll('.media-item-card');
            if (items.length > 1) {
                const line = window.innerHeight * 0.6;
                let current = 1;
                items.forEach((el, i) => { if (el.getBoundingClientRect().top < line) current = i + 1; });
                const pad = (n) => String(n).padStart(2, '0');
                counterEl.textContent = `${pad(current)} / ${pad(items.length)}`;
            } else {
                counterEl.textContent = '';
            }
        }

        if (projectScroller) {
            projectScroller.addEventListener('scroll', () => {
                if (!progressTicking) { progressTicking = true; requestAnimationFrame(updateProjectProgress); }
            }, { passive: true });
        }

        // Wheel past the bottom fills the bar, then moves on to the next project
        let pullAmount = 0;
        let pullResetTimer = null;
        const PULL_THRESHOLD = 700;

        function goToNextProject() {
            if (!currentProjectKey) return;
            pullAmount = 0;
            openProject(nextProjectKey(currentProjectKey));
        }

        function setupProjectExtras() {
            pullAmount = 0;
            updateProjectProgress();
            const next = projectScroller && projectScroller.querySelector('.next-project');
            if (!next) return;
            next.addEventListener('click', goToNextProject);
            next.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToNextProject(); }
            });
        }

        if (projectScroller) {
            projectScroller.addEventListener('wheel', (e) => {
                const bar = projectScroller.querySelector('.next-pull-bar');
                if (!bar) return;
                const atBottom = projectScroller.scrollTop + projectScroller.clientHeight >= projectScroller.scrollHeight - 2;
                if (!atBottom || e.deltaY <= 0) {
                    if (pullAmount) { pullAmount = 0; bar.style.transform = 'scaleX(0)'; }
                    return;
                }
                pullAmount += Math.min(e.deltaY, 80);
                bar.style.transform = `scaleX(${Math.min(1, pullAmount / PULL_THRESHOLD)})`;
                clearTimeout(pullResetTimer);
                if (pullAmount >= PULL_THRESHOLD) {
                    goToNextProject();
                    return;
                }
                pullResetTimer = setTimeout(() => { pullAmount = 0; bar.style.transform = 'scaleX(0)'; }, 900);
            }, { passive: true });
        }

        // Close project overlay
        function closeProject() {
            const overlay = document.getElementById('projectOverlay');
            if (!overlay || !document.body.classList.contains('project-open')) return;

            document.body.classList.remove('project-open');
            if (lenis) lenis.start();

            const closingKey = currentProjectKey;
            currentProjectKey = null;

            // Stop any running media (prevents audio playing in the background!)
            overlay.querySelectorAll('video').forEach(v => v.pause());

            const card = closingKey ? document.querySelector(`.feed-card[data-project="${closingKey}"]`) : null;

            // Return keyboard focus to the card that opened the project
            const focusTarget = card || lastFocusedCard;
            if (focusTarget && document.contains(focusTarget)) focusTarget.focus({ preventScroll: true });

            const hide = () => {
                overlay.style.display = 'none';
                overlay.style.pointerEvents = 'none';
            };

            if (typeof gsap === 'undefined' || reduceMotion) { hide(); return; }
            gsap.killTweensOf(overlay);

            // Reverse morph: hero shrinks back into its card if both are on screen
            const cardImg = card ? card.querySelector('.feed-card-img') : null;
            const heroBox = overlay.querySelector('.hero-media');
            if (cardImg && heroBox && cardImg.closest('.workspace-container.active') && isInViewport(cardImg) && isInViewport(heroBox)) {
                const clone = makeMorphClone(cardImg.currentSrc || cardImg.src, heroBox.getBoundingClientRect(), 0);
                const to = cardImg.getBoundingClientRect();
                heroBox.style.visibility = 'hidden';
                gsap.to(overlay, { opacity: 0, duration: 0.4, ease: 'power2.out', onComplete: hide });
                gsap.to(clone, {
                    left: to.left, top: to.top, width: to.width, height: to.height, borderRadius: 6,
                    duration: 0.7, ease: 'power3.inOut',
                    onComplete: () => gsap.to(clone, { opacity: 0, duration: 0.2, onComplete: () => clone.remove() })
                });
                return;
            }

            gsap.to(overlay, { opacity: 0, duration: 0.45, ease: "power2.out", onComplete: hide });
        }

        // Close button / Esc: unwind every #project entry we pushed, otherwise just clear the hash
        function requestCloseProject() {
            if (pushDepth > 0) {
                const steps = pushDepth;
                pushDepth = 0;
                history.go(-steps); // popstate → closeProject()
            } else {
                history.replaceState(null, '', location.pathname + location.search);
                closeProject();
            }
        }

        const closeProjectBtn = document.getElementById('closeProjectBtn');
        if (closeProjectBtn) {
            closeProjectBtn.addEventListener('click', requestCloseProject);
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.body.classList.contains('project-open')) {
                requestCloseProject();
            }
        });

        // Per-project URLs: index.html#<project-id>
        const projectFromHash = () => decodeURIComponent(location.hash.replace(/^#/, ''));

        window.addEventListener('popstate', (e) => {
            const key = projectFromHash();
            pushDepth = (e.state && e.state.depth) || 0;
            if (projectData[key]) {
                openProject(key, { fromHistory: true });
            } else {
                closeProject();
            }
        });

        if (projectData[projectFromHash()]) {
            openProject(projectFromHash(), { fromHistory: true });
        }

        // ==========================================================================
        // 6b. Interaction layer: custom cursor, magnetic buttons, card previews, cover field
        // ==========================================================================
        const hasGsap = typeof gsap !== 'undefined';
        const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const motionOK = hasGsap && !reduceMotion;

        // ---- Custom cursor (desktop): a labelled disc over cards, letters, NEXT ----
        if (motionOK && finePointer) {
            document.documentElement.classList.add('has-cursor');
            document.querySelectorAll('.grid-layout .letter-item').forEach(el => el.setAttribute('data-cursor', 'DRAG'));

            const cursor = document.createElement('div');
            cursor.className = 'cursor';
            cursor.setAttribute('aria-hidden', 'true');
            cursor.innerHTML = '<span class="cursor-label"></span>';
            document.body.appendChild(cursor);
            const cursorLabel = cursor.querySelector('.cursor-label');
            gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0 });
            const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
            const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
            let currentLabel = '';
            let placed = false;

            const setLabel = (label) => {
                if (label === currentLabel) return;
                currentLabel = label;
                if (label) {
                    cursorLabel.textContent = label;
                    cursor.setAttribute('data-label', label);
                }
                gsap.to(cursor, { scale: label ? 1 : 0, duration: label ? 0.35 : 0.25, ease: label ? 'back.out(1.7)' : 'power2.in', overwrite: 'auto' });
            };
            window.__cursorReset = () => setLabel('');

            window.addEventListener('mousemove', (e) => {
                if (!placed) { gsap.set(cursor, { x: e.clientX, y: e.clientY }); placed = true; }
                xTo(e.clientX);
                yTo(e.clientY);
            }, { passive: true });

            document.addEventListener('mouseover', (e) => {
                const t = e.target.closest('[data-cursor]');
                setLabel(t ? t.getAttribute('data-cursor') : '');
            });
            document.addEventListener('mouseleave', () => setLabel(''));
            window.addEventListener('blur', () => setLabel(''));

            // Magnetic buttons: drift toward the pointer, spring back on leave
            document.querySelectorAll('.filter-btn, .nav-toggle-btn, .nav-portfolio-link, .nav-logo, .close-project-btn').forEach(btn => {
                btn.addEventListener('mousemove', (e) => {
                    const r = btn.getBoundingClientRect();
                    gsap.to(btn, {
                        x: (e.clientX - (r.left + r.width / 2)) * 0.3,
                        y: (e.clientY - (r.top + r.height / 2)) * 0.4,
                        duration: 0.3, ease: 'power2.out', overwrite: 'auto'
                    });
                });
                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' });
                });
            });
        }

        // ---- Card hover previews -------------------------------------------------
        // Book/print work: scrub through pages by moving across the card.
        // Motion work: a muted loop of the project video plays on hover.
        if (motionOK) {
            feedCards.forEach(card => {
                const p = projectData[card.getAttribute('data-project')];
                const wrap = card.querySelector('.feed-card-image-wrap');
                if (!p || !wrap) return;
                const frames = Array.isArray(p.preview) ? p.preview : [];
                const video = (p.media || []).find(m => m.type === 'video');

                if (frames.length && finePointer) {
                    const all = [p.thumbSmall || p.thumb].concat(frames);
                    const layer = document.createElement('div');
                    layer.className = 'card-frames';
                    const ticks = document.createElement('div');
                    ticks.className = 'card-frame-ticks';
                    ticks.innerHTML = all.map(() => '<span></span>').join('');
                    wrap.appendChild(layer);
                    wrap.appendChild(ticks);
                    let built = false;
                    let shown = 0;

                    const build = () => {
                        if (built) return;
                        built = true;
                        layer.innerHTML = frames.map(src => `<img src="${escapeHtml(src)}" alt="" decoding="async">`).join('');
                    };
                    const show = (i) => {
                        if (i === shown) return;
                        shown = i;
                        layer.querySelectorAll('img').forEach((img, k) => img.classList.toggle('is-on', k === i - 1));
                        ticks.querySelectorAll('span').forEach((s, k) => s.classList.toggle('is-on', k === i));
                    };

                    card.addEventListener('mouseenter', () => { build(); card.classList.add('is-scrubbing'); ticks.children[0].classList.add('is-on'); });
                    card.addEventListener('mousemove', (e) => {
                        const r = wrap.getBoundingClientRect();
                        const ratio = Math.min(0.999, Math.max(0, (e.clientX - r.left) / r.width));
                        show(Math.floor(ratio * all.length));
                    });
                    card.addEventListener('mouseleave', () => {
                        card.classList.remove('is-scrubbing');
                        show(0);
                        ticks.children[0].classList.remove('is-on');
                    });
                } else if (video && finePointer) {
                    let vid = null;
                    let hoverTimer = null;
                    card.addEventListener('mouseenter', () => {
                        hoverTimer = setTimeout(() => {
                            if (!vid) {
                                vid = document.createElement('video');
                                vid.className = 'card-video';
                                vid.src = video.src;
                                vid.muted = true;
                                vid.loop = true;
                                vid.playsInline = true;
                                vid.preload = 'auto';
                                vid.setAttribute('aria-hidden', 'true');
                                vid.addEventListener('playing', () => vid.classList.add('is-on'));
                                wrap.appendChild(vid);
                            }
                            const playing = vid.play();
                            if (playing && playing.catch) playing.catch(() => { });
                            card.classList.add('is-playing');
                        }, 180);
                    });
                    card.addEventListener('mouseleave', () => {
                        clearTimeout(hoverTimer);
                        card.classList.remove('is-playing');
                        if (vid) { vid.pause(); vid.classList.remove('is-on'); }
                    });
                }

                // Touch screens: book projects slowly flip through pages while the card is in view
                if (frames.length && !finePointer && 'IntersectionObserver' in window) {
                    const all = [p.thumbSmall || p.thumb].concat(frames);
                    const layer = document.createElement('div');
                    layer.className = 'card-frames';
                    wrap.appendChild(layer);
                    let timer = null;
                    let i = 0;
                    const io = new IntersectionObserver((entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
                                if (!layer.children.length) layer.innerHTML = frames.map(src => `<img src="${escapeHtml(src)}" alt="" decoding="async">`).join('');
                                if (!timer) timer = setInterval(() => {
                                    i = (i + 1) % all.length;
                                    Array.from(layer.children).forEach((img, k) => img.classList.toggle('is-on', k === i - 1));
                                }, 1400);
                            } else if (timer) {
                                clearInterval(timer);
                                timer = null;
                            }
                        });
                    }, { threshold: [0, 0.6] });
                    io.observe(card);
                }
            });
        }

        // ---- Cover: letters lean away from the cursor / sway with device tilt ----
        // Uses the CSS `translate`/`rotate` properties (via --fx/--fy/--fr) so it never fights with
        // the GSAP transforms used by drag, drop-bounce, magnet and the scatter transition.
        if (motionOK) {
            const coverItems = Array.from(document.querySelectorAll('.grid-layout .letter-item')).map(el => ({
                el, depth: 0.6 + Math.random() * 0.8, cx: 0, cy: 0, cr: 0, tx: 0, ty: 0, tr: 0
            }));
            // When a letter is grabbed, drop its field offset first so the drag code measures its true spot
            coverItems.forEach(it => {
                const zero = () => {
                    it.cx = it.cy = it.cr = it.tx = it.ty = it.tr = 0;
                    it.el.style.setProperty('--fx', '0px');
                    it.el.style.setProperty('--fy', '0px');
                    it.el.style.setProperty('--fr', '0deg');
                };
                it.el.addEventListener('mousedown', zero, true);
                it.el.addEventListener('touchstart', zero, { capture: true, passive: true });
            });
            const coverActive = () => coverFieldEnabled && coverView && coverView.classList.contains('active') && !document.body.classList.contains('project-open');

            const fieldLoop = () => {
                const active = coverActive();
                coverItems.forEach(it => {
                    if (it.el.classList.contains('is-dragging')) return; // freeze while held
                    const tx = active ? it.tx : 0, ty = active ? it.ty : 0, tr = active ? it.tr : 0;
                    const nx = it.cx + (tx - it.cx) * 0.1;
                    const ny = it.cy + (ty - it.cy) * 0.1;
                    const nr = it.cr + (tr - it.cr) * 0.1;
                    if (Math.abs(nx - it.cx) + Math.abs(ny - it.cy) + Math.abs(nr - it.cr) < 0.01) return;
                    it.cx = nx; it.cy = ny; it.cr = nr;
                    it.el.style.setProperty('--fx', nx.toFixed(2) + 'px');
                    it.el.style.setProperty('--fy', ny.toFixed(2) + 'px');
                    it.el.style.setProperty('--fr', nr.toFixed(2) + 'deg');
                });
                requestAnimationFrame(fieldLoop);
            };
            requestAnimationFrame(fieldLoop);

            if (finePointer) {
                const RADIUS = 240;
                let fieldTick = false;
                let mx = -9999, my = -9999;
                const applyField = () => {
                    fieldTick = false;
                    coverItems.forEach(it => {
                        if (it.el.classList.contains('is-hovered')) { it.tx = it.ty = it.tr = 0; return; }
                        const r = it.el.getBoundingClientRect();
                        const dx = (r.left + r.width / 2) - mx;
                        const dy = (r.top + r.height / 2) - my;
                        const d = Math.hypot(dx, dy) || 1;
                        const f = Math.max(0, 1 - d / RADIUS);
                        const push = f * f * 26;
                        it.tx = dx / d * push;
                        it.ty = dy / d * push;
                        it.tr = (dx > 0 ? 1 : -1) * f * 9;
                    });
                };
                window.addEventListener('mousemove', (e) => {
                    mx = e.clientX; my = e.clientY;
                    if (!fieldTick) { fieldTick = true; requestAnimationFrame(applyField); }
                }, { passive: true });
            } else if ('DeviceOrientationEvent' in window) {
                const onTilt = (e) => {
                    if (e.gamma == null) return;
                    const gx = Math.max(-30, Math.min(30, e.gamma)) / 30;
                    const gy = Math.max(-30, Math.min(30, (e.beta || 0) - 45)) / 30;
                    coverItems.forEach(it => {
                        it.tx = gx * 16 * it.depth;
                        it.ty = gy * 12 * it.depth;
                        it.tr = gx * 6 * it.depth;
                    });
                };
                const DOE = window.DeviceOrientationEvent;
                if (typeof DOE.requestPermission === 'function') {
                    // iOS asks for motion access; ask on the first touch of a cover letter
                    const ask = () => {
                        DOE.requestPermission().then(state => {
                            if (state === 'granted') window.addEventListener('deviceorientation', onTilt);
                        }).catch(() => { });
                    };
                    document.querySelectorAll('.grid-layout .letter-item').forEach(el => el.addEventListener('touchend', ask, { once: true }));
                } else {
                    window.addEventListener('deviceorientation', onTilt);
                }
            }
        }

        // ==========================================================================
        // 7. Modals (About Me) Trigger
        // ==========================================================================
        const aboutBubble = document.getElementById('aboutBubble');
        const aboutModal = document.getElementById('aboutModal');
        const modalClose = document.getElementById('modalClose');

        if (aboutBubble && aboutModal && modalClose) {
            aboutBubble.addEventListener('click', () => {
                aboutModal.classList.add('active');
                document.body.classList.add('modal-open');
                if (lenis) lenis.stop();
            });

            const closeAboutModal = () => {
                aboutModal.classList.remove('active');
                document.body.classList.remove('modal-open');
                if (lenis) lenis.start();
            };

            modalClose.addEventListener('click', closeAboutModal);
            aboutModal.addEventListener('click', (e) => {
                if (e.target === aboutModal) {
                    closeAboutModal();
                }
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && aboutModal.classList.contains('active')) {
                    closeAboutModal();
                }
            });
        }

    } catch (err) {
        console.error("Initialization error in portfolio script:", err);
    }
});
