// "use client";

// import { useState } from "react";
// // import { useSpeechRecognition } from "../(components)/useSpeechRecognition";
// // import { useSpeechSynthesis } from "../(components)/useSpeechSynthesis";
// import { useSpeechRecognition } from "~/components/speech-recognition/useSpeechRecognition";
// import { useSpeechSynthesis } from "~/components/speech-recognition/useSpeechSynthesis";

// export default function SpeechPage() {
//     const [lang, setLang] = useState("en-US");
//     const [ttsText, setTtsText] = useState("Hello! This is a Web Speech API demo.");
//     const {
//         supported: recSupported,
//         listening,
//         finalTranscript,
//         interimTranscript,
//         error,
//         start,
//         stop,
//         reset,
//     } = useSpeechRecognition({ lang, continuous: true, interimResults: true });

//     const {
//         supported: ttsSupported,
//         voices,
//         speaking,
//         speak,
//         cancel,
//         pause,
//         resume,
//     } = useSpeechSynthesis();

//     return (
//         <main className="min-h-screen mx-auto max-w-3xl p-6 space-y-8">
//             <header className="space-y-2">
//                 <h1 className="text-2xl font-semibold">Web Speech API — Next.js + TSX</h1>
//                 <p className="text-sm opacity-80">
//                     Speech Recognition (mic → text) and Speech Synthesis (text → voice).
//                 </p>
//             </header>

//             {/* Language */}
//             <section className="space-y-2">
//                 <label className="text-sm font-medium">Recognition Language</label>
//                 <select
//                     className="border rounded-xl px-3 py-2"
//                     value={lang}
//                     onChange={(e) => setLang(e.target.value)}
//                 >
//                     <option value="en-US">English (US)</option>
//                     <option value="en-GB">English (UK)</option>
//                     <option value="de-DE">Deutsch (DE)</option>
//                     <option value="es-ES">Español (ES)</option>
//                     <option value="fr-FR">Français (FR)</option>
//                     <option value="ja-JP">日本語</option>
//                     <option value="ko-KR">한국어</option>
//                     <option value="zh-CN">中文 (简体)</option>
//                 </select>
//                 {!recSupported && (
//                     <p className="text-sm text-red-600">
//                         SpeechRecognition not supported in this browser. Try Chrome/Edge.
//                     </p>
//                 )}
//             </section>

//             {/* Recognition Controls */}
//             <section className="space-y-3">
//                 <div className="flex gap-3">
//                     <button
//                         onClick={start}
//                         disabled={!recSupported || listening}
//                         className="rounded-2xl px-4 py-2 border shadow-sm disabled:opacity-50"
//                     >
//                         🎙️ Start
//                     </button>
//                     <button
//                         onClick={stop}
//                         disabled={!recSupported || !listening}
//                         className="rounded-2xl px-4 py-2 border shadow-sm disabled:opacity-50"
//                     >
//                         ⏹ Stop
//                     </button>
//                     <button
//                         onClick={reset}
//                         className="rounded-2xl px-4 py-2 border shadow-sm"
//                     >
//                         ♻️ Reset
//                     </button>
//                 </div>

//                 {error && <p className="text-sm text-red-600">Error: {error}</p>}

//                 <div className="space-y-2">
//                     <label className="text-sm font-medium">Interim</label>
//                     <div className="min-h-[48px] rounded-xl border p-3 text-sm opacity-80">
//                         {interimTranscript || <span className="opacity-50">…</span>}
//                     </div>
//                 </div>

//                 <div className="space-y-2">
//                     <label className="text-sm font-medium">Final Transcript</label>
//                     <div className="min-h-[96px] rounded-xl border p-3">
//                         {finalTranscript || <span className="opacity-50">Nothing yet.</span>}
//                     </div>
//                 </div>
//             </section>

//             {/* TTS */}
//             <section className="space-y-3">
//                 <h2 className="text-lg font-semibold">Text to Speech</h2>
//                 {!ttsSupported && (
//                     <p className="text-sm text-red-600">SpeechSynthesis not supported.</p>
//                 )}

//                 <textarea
//                     className="w-full min-h-[100px] border rounded-xl p-3"
//                     value={ttsText}
//                     onChange={(e) => setTtsText(e.target.value)}
//                     placeholder="Type something to speak…"
//                 />

//                 <div className="flex flex-wrap items-center gap-3">
//                     <select
//                         className="border rounded-xl px-3 py-2"
//                         defaultValue=""
//                         onChange={(e) => {
//                             const voiceURI = e.target.value || undefined;
//                             // Speak with selected voice to preview
//                             if (voiceURI) {
//                                 speak(ttsText, { voiceURI });
//                             }
//                         }}
//                     >
//                         <option value="">Default voice</option>
//                         {voices.map((v) => (
//                             <option key={v.voiceURI} value={v.voiceURI}>
//                                 {v.name} ({v.lang})
//                             </option>
//                         ))}
//                     </select>

//                     <button
//                         onClick={() => speak(ttsText, {})}
//                         disabled={!ttsSupported || !ttsText.trim()}
//                         className="rounded-2xl px-4 py-2 border shadow-sm disabled:opacity-50"
//                     >
//                         🔊 Speak
//                     </button>
//                     <button
//                         onClick={pause}
//                         className="rounded-2xl px-4 py-2 border shadow-sm"
//                     >
//                         ⏸ Pause
//                     </button>
//                     <button
//                         onClick={resume}
//                         className="rounded-2xl px-4 py-2 border shadow-sm"
//                     >
//                         ▶️ Resume
//                     </button>
//                     <button
//                         onClick={cancel}
//                         disabled={!speaking}
//                         className="rounded-2xl px-4 py-2 border shadow-sm disabled:opacity-50"
//                     >
//                         🛑 Cancel
//                     </button>
//                 </div>
//             </section>
//         </main>
//     );
// }

"use client";
import React, { useState } from "react";

export default function SpeechPage() {
    const [transcript, setTranscript] = useState("");
    const [isListening, setIsListening] = useState(false);

    const startListening = () => {
        try {
            const SpeechRecognition =
                (window as any).SpeechRecognition ||
                (window as any).webkitSpeechRecognition;
            if (!SpeechRecognition) {
                alert("Your browser does not support Speech Recognition.");
                return;
            }

            const recognition = new SpeechRecognition();
            recognition.lang = "en-US";
            recognition.continuous = false;
            recognition.interimResults = false;

            recognition.onstart = () => {
                setIsListening(true);
                console.log("🎤 Listening...");
            };

            recognition.onresult = (event: SpeechRecognitionEvent) => {
                const text = event.results[0][0].transcript;
                console.log("Recognized:", text);
                setTranscript(text);
            };

            recognition.onerror = (event: any) => {
                console.error("Recognition error:", event.error);
                alert(`Error: ${event.error}`);
            };

            recognition.onend = () => {
                setIsListening(false);
                console.log("Stopped listening.");
            };

            recognition.start();
        } catch (err) {
            console.error("Error starting recognition:", err);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Speech Recognition Demo</h1>
            <button onClick={startListening} disabled={isListening}>
                {isListening ? "Listening..." : "Start Listening"}
            </button>
            <p>
                <strong>Transcript:</strong> {transcript}
            </p>
        </div>
    );
}
