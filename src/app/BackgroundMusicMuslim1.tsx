"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Volume2, VolumeX } from "lucide-react";

export interface BackgroundMusicHandle {
  start: () => void;
}

const BackgroundMusicMuslim1 = forwardRef<BackgroundMusicHandle>(
  function BackgroundMusicMuslim1(_props, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const isMutedRef = useRef(false);
    const unlockListenerRef = useRef<(() => void) | null>(null);

    const clearUnlockListener = useCallback(() => {
      if (unlockListenerRef.current) {
        window.removeEventListener("pointerdown", unlockListenerRef.current);
        unlockListenerRef.current = null;
      }
    }, []);

    const attemptPlay = useCallback(() => {
      const audio = audioRef.current;
      if (!audio || isMutedRef.current) return;

      audio.muted = false;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          clearUnlockListener();
        })
        .catch(() => {
          setIsPlaying(false);
          if (!unlockListenerRef.current) {
            const onFirstGesture = () => {
              clearUnlockListener();
              if (!isMutedRef.current) {
                attemptPlay();
              }
            };
            unlockListenerRef.current = onFirstGesture;
            window.addEventListener("pointerdown", onFirstGesture, {
              once: true,
              passive: true,
            });
          }
        });
    }, [clearUnlockListener]);

    useImperativeHandle(
      ref,
      () => ({
        start: () => {
          attemptPlay();
        },
      }),
      [attemptPlay]
    );

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      const onPlay = () => setIsPlaying(true);
      const onPause = () => setIsPlaying(false);
      audio.addEventListener("play", onPlay);
      audio.addEventListener("pause", onPause);

      return () => {
        audio.removeEventListener("play", onPlay);
        audio.removeEventListener("pause", onPause);
        clearUnlockListener();
        audio.pause();
      };
    }, [clearUnlockListener]);

    const handleToggle = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (isMuted || !isPlaying) {
        isMutedRef.current = false;
        setIsMuted(false);
        attemptPlay();
      } else {
        isMutedRef.current = true;
        setIsMuted(true);
        audio.muted = true;
        audio.pause();
      }
    };

    const showSoundOn = isPlaying && !isMuted;

    return (
      <>
        <audio
          ref={audioRef}
          src="/music.mp3"
          loop
          preload="auto"
          playsInline
        />
        <button
          type="button"
          className="m1-music-btn"
          onClick={handleToggle}
          aria-label={
            showSoundOn ? "Mute background music" : "Play background music"
          }
          title={showSoundOn ? "Mute music" : "Play music"}
        >
          {showSoundOn ? (
            <Volume2 size={18} strokeWidth={1.75} />
          ) : (
            <VolumeX size={18} strokeWidth={1.75} />
          )}
        </button>
      </>
    );
  }
);

export default BackgroundMusicMuslim1;
