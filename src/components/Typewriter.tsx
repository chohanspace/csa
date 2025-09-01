"use client";

import React, { useState, useEffect, useRef } from 'react';

interface TypewriterProps {
  text: string;
  onFinished?: () => void;
  renderText?: (text: string) => React.ReactNode;
  onCharacterTyped?: () => void;
}

export const Typewriter = ({ text, onFinished, renderText, onCharacterTyped }: TypewriterProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const onFinishedRef = useRef(onFinished);
  const onCharacterTypedRef = useRef(onCharacterTyped);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  useEffect(() => {
    onCharacterTypedRef.current = onCharacterTyped;
  }, [onCharacterTyped]);

  useEffect(() => {
    if (text === undefined || text === null) return;
    
    setIsTyping(true);
    setDisplayedText('');
    let i = 0;
    const intervalId = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        if (onCharacterTypedRef.current) {
          onCharacterTypedRef.current();
        }
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
        i++;
      } else {
        clearInterval(intervalId);
        setIsTyping(false);
        if (onFinishedRef.current) {
          onFinishedRef.current();
        }
      }
    }, 20); // Adjust typing speed here

    return () => clearInterval(intervalId);
  }, [text]);

  const content = renderText ? renderText(displayedText) : displayedText;

  return (
    <div className="whitespace-pre-wrap">
      {content}
      {isTyping && <span className="inline-block w-2 h-4 ml-1 bg-primary rounded-full animate-bounce" />}
    </div>
  );
};
