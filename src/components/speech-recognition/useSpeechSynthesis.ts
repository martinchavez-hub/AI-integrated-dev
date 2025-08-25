"use client";

import { useEffect, useRef, useState } from "react";

export function useSpeechSynthesis() {
    const [supported, setSupported] = useState(false);
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [speaking, setSpeaking] = useState(false);
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

    useEffect(() => {
        if (typeof window === "undefined" || typeof window.speechSynthesis === "undefined") {
            setSupported(false);
            return;
        }
        setSupported(true);

        const loadVoices = () => {
            const vs = window.speechSynthesis.getVoices();
            setVoices(vs);
        };

        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;

        return () => {
            window.speechSynthesis.onvoiceschanged = null as any;
        };
    }, []);

    const speak = (text: string, opts?: { voiceURI?: string; rate?: number; pitch?: number; lang?: string }) => {
        if (!supported || !text) return;
        // cancel any current speech
        window.speechSynthesis.cancel();

        const u = new SpeechSynthesisUtterance(text);
        if (opts?.voiceURI) {
            const v = voices.find((v) => v.voiceURI === opts.voiceURI);
            if (v) u.voice = v;
        }
        if (opts?.rate) u.rate = opts.rate;     // 0.1 – 10 (1 = default)
        if (opts?.pitch) u.pitch = opts.pitch;  // 0 – 2   (1 = default)
        if (opts?.lang) u.lang = opts.lang;

        u.onstart = () => setSpeaking(true);
        u.onend = () => setSpeaking(false);
        u.onerror = () => setSpeaking(false);

        utteranceRef.current = u;
        window.speechSynthesis.speak(u);
    };

    const cancel = () => {
        if (!supported) return;
        window.speechSynthesis.cancel();
        setSpeaking(false);
    };

    const pause = () => {
        if (!supported) return;
        window.speechSynthesis.pause();
    };

    const resume = () => {
        if (!supported) return;
        window.speechSynthesis.resume();
    };

    return { supported, voices, speaking, speak, cancel, pause, resume };
}
