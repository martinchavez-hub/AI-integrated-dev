"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type UseSpeechRecognitionOptions = {
  lang?: string; // e.g. "en-US"
  continuous?: boolean;
  interimResults?: boolean;
};

export function useSpeechRecognition(opts: UseSpeechRecognitionOptions = {}) {
  const { lang = "en-US", continuous = true, interimResults = true } = opts;

  const recognitionRef = useRef<any | null>(null);

  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [finalTranscript, setFinalTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setSupported(false);
      return;
    }
    setSupported(true);

    const r = new SR();
    r.lang = lang;
    r.continuous = continuous;
    r.interimResults = interimResults;

    r.onresult = (event: any) => {
      let interim = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i][0].transcript;
        if (event.results[i].isFinal) final += res;
        else interim += res;
      }
      if (interim) setInterimTranscript(interim);
      if (final) {
        setFinalTranscript((prev) => (prev ? `${prev} ${final}` : final));
        setInterimTranscript("");
      }
    };

    r.onerror = (e: any) => {
      console.error("Recognition error:", e);
      setError(e?.error || "speech_recognition_error");
    };

    r.onend = () => setListening(false);

    recognitionRef.current = r;

    return () => {
      try {
        r.onresult = null;
        r.onerror = null;
        r.onend = null;
        if (listening) r.stop();
      } catch { }
      recognitionRef.current = null;
    };
  }, [lang, continuous, interimResults, listening]);

  /**
   * Ask for microphone permission before starting recognition
   */
  const start = useCallback(async () => {
    setError(null);

    if (!recognitionRef.current) return;

    try {
      // Ensure mic permission is granted first
      await navigator.mediaDevices.getUserMedia({ audio: true });

      recognitionRef.current.start();
      setListening(true);
    } catch (err: any) {
      console.error("Mic access error:", err);
      setError("Microphone permission denied");
    }
  }, []);

  const stop = useCallback(() => {
    if (!recognitionRef.current) return;
    recognitionRef.current.stop();
    setListening(false);
  }, []);

  const reset = useCallback(() => {
    setFinalTranscript("");
    setInterimTranscript("");
    setError(null);
  }, []);

  return {
    supported,
    listening,
    finalTranscript,
    interimTranscript,
    error,
    start,
    stop,
    reset,
  };
}
