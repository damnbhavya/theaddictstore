"use client";

import { useState, useEffect, useCallback } from "react";

interface TypewriterProps {
  className?: string;
  text?: string;
}

export default function Typewriter({ className = "", text = "COMING SOON" }: TypewriterProps) {
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const tick = useCallback(() => {
    if (!isDeleting && charIndex === text.length) {
      return setTimeout(() => setIsDeleting(true), 1800);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      return setTimeout(() => {}, 500);
    }

    const speed = isDeleting ? 40 : 80;
    return setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);
  }, [charIndex, isDeleting, text.length]);

  useEffect(() => {
    if (!mounted) return;
    const timeout = tick();
    return () => clearTimeout(timeout);
  }, [tick, mounted]);

  if (!mounted) {
    return (
      <span className={className}>
        {text}
        <span className="animate-blink ml-[1px]">|</span>
      </span>
    );
  }

  return (
    <span className={className} aria-label={text}>
      {text.slice(0, charIndex)}
      <span className="animate-blink ml-[1px]">|</span>
    </span>
  );
}
