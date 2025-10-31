// src/components/VideoScrollAnimation.jsx
import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './VideoScrollAnimation.css'; 

// --- Register the ScrollTrigger plugin once ---
gsap.registerPlugin(ScrollTrigger);

function VideoScrollAnimation() {
  const containerRef = useRef(null); // Ref for the main container
  const video1Ref = useRef(null);    // Ref for video 1
  const video2Ref = useRef(null);    // Ref for video 2
  const audioCtxRef = useRef(null);
  const autoTimeoutRef = useRef(null);
  const autoTlRef = useRef(null);

  useLayoutEffect(() => {
    // Ensure videos are loaded before creating ScrollTrigger
    const videosLoaded = [
      new Promise(resolve => { if (video1Ref.current) video1Ref.current.oncanplaythrough = resolve; else resolve(); }),
      new Promise(resolve => { if (video2Ref.current) video2Ref.current.oncanplaythrough = resolve; else resolve(); })
    ];

    Promise.all(videosLoaded).then(() => {
      let ctx = gsap.context(() => {
        // Setup a simple AudioContext for a synthesized SFX (may be blocked until user gesture)
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          audioCtxRef.current = new AudioCtx();
        } catch (e) {
          audioCtxRef.current = null;
        }

        // Helper to play a short 'whoosh' sound effect using Web Audio API
        // (disabled for silent transitions - keep function here in case it's needed later)
        /*
        const playSfx = () => {
          const ac = audioCtxRef.current;
          if (!ac) return;
          if (ac.state === 'suspended') ac.resume().catch(() => {});

          const now = ac.currentTime;
          const duration = 0.9; // whoosh duration in seconds
          const bufferSize = ac.sampleRate * duration;
          const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }

          const noise = ac.createBufferSource();
          noise.buffer = buffer;
          noise.loop = false;

          const filter = ac.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(150, now);
          filter.Q.setValueAtTime(0.7, now);

          const gain = ac.createGain();
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.6, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

          filter.frequency.linearRampToValueAtTime(4000, now + duration);

          noise.connect(filter);
          filter.connect(gain);
          gain.connect(ac.destination);

          noise.start(now);
          noise.stop(now + duration + 0.05);
        };
        */

        // Explicitly set starting positions
        if (video1Ref.current) gsap.set(video1Ref.current, { yPercent: 0, xPercent: -50, opacity: 1 });
        if (video2Ref.current) gsap.set(video2Ref.current, { yPercent: 0, xPercent: -50, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom+=2000 top",
            scrub: true,
            pin: true,
            // markers: true, // Uncomment for debugging
          }
        });

        // --- Animation Sequence ---
        // Sequence: fade out video-1, then slide it up, then bring video-2 into view
        tl.addLabel('startFade')
          .to(
            ".video-1",
            { opacity: 0, duration: 0.8, ease: "power2.inOut" },
            'startFade'
          )
          .addLabel('afterFade', 'startFade+=0.8')
          // slide video-1 up after the fade completes
          .to(
            ".video-1",
            { yPercent: -100, duration: 1.6, ease: "power2.inOut" },
            'afterFade'
          )
          // Fade in video-2 after video-1 has moved away
          .to(
            ".video-2",
            {
              opacity: 1,
              duration: 1.2,
              ease: "power2.inOut",
            },
            'afterFade+=1.6'
          );

        tl.to({}, { duration: 1 }); // final delay

        // --- Auto-swipe timeline (runs if user doesn't interact) ---
        // Build a separate timeline that mirrors the swipe animation but isn't tied to scroll
        autoTlRef.current = gsap.timeline({ paused: true });
        // auto: fade video-1, then slide it up, then reveal video-2
        autoTlRef.current
          .to('.video-1', { opacity: 0, duration: 0.8, ease: 'power2.inOut' }, 0)
          .to('.video-1', { yPercent: -100, duration: 1.6, ease: 'power2.inOut' }, 0.8)
          .to('.video-2', { opacity: 1, duration: 1.2, ease: 'power2.inOut' }, 0.8 + 1.6);

        // Start a 5-second timer to auto-play the swipe if the user doesn't interact
        autoTimeoutRef.current = setTimeout(() => {
          if (autoTlRef.current) autoTlRef.current.play();
          autoTimeoutRef.current = null;
        }, 5000);

        // If the user interacts (scroll, touch, wheel), cancel the auto-swipe
        const cancelAuto = () => {
          if (autoTimeoutRef.current) {
            clearTimeout(autoTimeoutRef.current);
            autoTimeoutRef.current = null;
          }
        };

        window.addEventListener('wheel', cancelAuto, { passive: true });
        window.addEventListener('touchstart', cancelAuto, { passive: true });
        window.addEventListener('scroll', cancelAuto, { passive: true });

        // Ensure cleanup removes listeners/timers and kills the auto timeline
        const cleanupAuto = () => {
          cancelAuto();
          if (autoTlRef.current) {
            try { autoTlRef.current.kill(); } catch (e) {}
            autoTlRef.current = null;
          }
          window.removeEventListener('wheel', cancelAuto);
          window.removeEventListener('touchstart', cancelAuto);
          window.removeEventListener('scroll', cancelAuto);
        };

        return () => {
          // revert any gsap context/tweens
          try { ctx.revert(); } catch (e) {}
          // cleanup auto-swipe listeners/timers
          try { cleanupAuto(); } catch (e) {}
          // close audio context if it exists
          try {
            if (audioCtxRef.current && typeof audioCtxRef.current.close === 'function') {
              audioCtxRef.current.close();
              audioCtxRef.current = null;
            }
          } catch (e) {}
        };
      });
    });
  }, []); 

  return (
    <div className="video-scroll-animation-section" ref={containerRef}>
      <video
        ref={video1Ref}
        className="animation-video video-1"
        src="/src/assets/videos/Indra_s_Thunderous_Arrival_Video.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      ></video>

      <video
        ref={video2Ref}
        className="animation-video video-2"
        src="/src/assets/videos/Rigveda_Varuna_Video_Generation.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      ></video>
    </div>
  );
}

export default VideoScrollAnimation;