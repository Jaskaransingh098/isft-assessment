"use client";

import { useState, useEffect, useRef } from "react";

interface TypewriterTextProps {
  words?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseAfterType?: number;
  pauseAfterDelete?: number;
  className?: string;
  cursorClassName?: string;
}

const DEFAULT_WORDS = [
  "Are Made.",
  "Master Risk.",
  "Build Edge.",
  "Trade Live.",
  "Scale Desks.",
];

export default function TypewriterText({
  words = DEFAULT_WORDS,
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseAfterType = 2200,
  pauseAfterDelete = 400,
  className = "",
  cursorClassName = "",
}: TypewriterTextProps) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const wordIndexRef = useRef(0);
  const wordsRef = useRef(words);

  useEffect(() => {
    wordsRef.current = words;
  }, [words]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const step = () => {
      const currentList = wordsRef.current;
      const currentWord = currentList[wordIndexRef.current] || "";

      if (!isDeleting) {
        if (text.length < currentWord.length) {
          timeoutId = setTimeout(() => {
            setText(currentWord.slice(0, text.length + 1));
          }, typingSpeed);
        } else {
          timeoutId = setTimeout(() => {
            setIsDeleting(true);
          }, pauseAfterType);
        }
      } else {
        if (text.length > 0) {
          timeoutId = setTimeout(() => {
            setText((prev) => prev.slice(0, -1));
          }, deletingSpeed);
        } else {
          wordIndexRef.current = (wordIndexRef.current + 1) % currentList.length;
          timeoutId = setTimeout(() => {
            setIsDeleting(false);
          }, pauseAfterDelete);
        }
      }
    };

    step();
    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, typingSpeed, deletingSpeed, pauseAfterType, pauseAfterDelete]);

  return (
    <span className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span className="min-w-[0.5ch]">{text || "\u00A0"}</span>
      <span
        className={`inline-block w-[3px] sm:w-[4px] h-[0.8em] bg-teal-dark animate-pulse ml-1.5 align-middle rounded-full shrink-0 ${cursorClassName}`}
      />
    </span>
  );
}
