'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { executives } from '../../lib/executives';

type DidConfig = { configured: boolean; agentId: string | null; clientKey: string | null };

type Executive = (typeof executives)[number];
type ChatMessage = { role: 'user' | 'assistant'; content: string };

type BrowserSpeechRecognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort?: () => void;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
};

const voiceHints: Record<string, string[]> = {
  Heather: ['Samantha', 'Ava', 'Karen', 'female'],
  Nova: ['Samantha', 'Ava', 'Zira', 'female'],
  Scout: ['Daniel', 'Alex', 'male'],
  Atlas: ['Aaron', 'Daniel', 'male'],
  Oracle: ['Samantha', 'Ava', 'female'],
  Ethos: ['Daniel', 'Alex', 'male'],
  Ledger: ['Daniel', 'Alex', 'male'],
};

const voiceSettings: Record<string, { rate: number; pitch: number }> = {
  Heather: { rate: 1.02, pitch: 1.05 },
  Nova: { rate: 0.96, pitch: 1.02 },
  Scout: { rate: 1.02, pitch: 0.96 },
  Atlas: { rate: 0.96, pitch: 0.92 },
  Oracle: { rate: 0.98, pitch: 1.02 },
  Ethos: { rate: 0.9, pitch: 0.9 },
  Ledger: { rate: 0.94, pitch: 0.9 },
};

function introFor(executive: Executive) {
  if (executive.name === 'Eva') {
    return 'Hello Jim. Eva here. The executive voice room is online. You can speak naturally, and in hands-free mode I will keep the conversation moving without making you tap between turns. What shall we tackle first?';
  }
  return `Hello Jim. I am ${executive.name}, your ${executive.role}. My focus is ${executive.focus}. I am ready when you are.`;
}

function findVoice(name: string, voices: SpeechSynthesisVoice[]) {
  const hints = voiceHints[name] ?? [];
  for (const hint of hints) {
    const voice = voices.find((candidate) =>
      `${candidate.name} ${candidate.lang}`.toLowerCase().includes(hint.toLowerCase()),
    );
    if (voice) return voice;
  }
  return voices.find((voice) => voice.lang.toLowerCase().startsWith('en')) ?? voices[0];
}

export default function TalkingAvatarsPage() {
  const [selectedName, setSelectedName] = useState('Eva');
  const [speakingName, setSpeakingName] = useState('');
  const [speechBeat, setSpeechBeat] = useState(0);
  const [input, setInput] = useState('');
  const [reply, setReply] = useState('');
  const historyRef = useRef<ChatMessage[]>([]);
  const evaSpeechRef = useRef<{ abort: AbortController; audio?: HTMLAudioElement; url?: string } | null>(null);
  const [evaVoiceError, setEvaVoiceError] = useState('');
  const [busy, setBusy] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [handsFree, setHandsFree] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [recognitionSupported, setRecognitionSupported] = useState(true);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const handsFreeRef = useRef(false);
  const busyRef = useRef(false);
  const speakingRef = useRef(false);
  const restartTimerRef = useRef<number | null>(null);
  const bargeInRef = useRef<BrowserSpeechRecognition | null>(null);
  const didManagerRef = useRef<any>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [didReady, setDidReady] = useState(false);
  const [avatarRequested, setAvatarRequested] = useState(false);

  const selected = useMemo(
    () => executives.find((executive) => executive.name === selectedName) ?? executives[0],
    [selectedName],
  );

  useEffect(() => {
    const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    const canListen = typeof window !== 'undefined' && Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
    setSpeechSupported(canSpeak);
    setRecognitionSupported(canListen);

    return () => {
      handsFreeRef.current = false;
      releaseEvaSpeech();
      try { void didManagerRef.current?.interrupt?.({ type: 'manual' }); } catch {}
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      try { recognitionRef.current?.abort?.(); } catch {}
      try { recognitionRef.current?.stop(); } catch {}
      if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current);
      try { bargeInRef.current?.abort?.(); } catch {}
      try { bargeInRef.current?.stop(); } catch {}
    };
  }, []);

  useEffect(() => {
    if (!avatarRequested) return;
    let cancelled = false;
    let manager: any = null;
    async function connectLipSyncAvatar() {
      try {
        const response = await fetch('/api/creator-teacher/digital-human', { cache: 'no-store' });
        const config = (await response.json()) as DidConfig;
        if (cancelled || !response.ok || !config.configured || !config.agentId || !config.clientKey) return;
        const sdk: any = await import('@d-id/client-sdk');
        manager = await sdk.createAgentManager(config.agentId, {
          auth: { type: 'key', clientKey: config.clientKey },
          callbacks: {
            onSrcObjectReady(stream: MediaStream) { if (videoRef.current) videoRef.current.srcObject = stream; },
            onConnectionStateChange(state: string) {
              if (!cancelled && String(state || '').toLowerCase().includes('connect')) setDidReady(true);
            },
            onError(error: unknown) { console.error('Executive live avatar error', error); },
          },
          streamOptions: { compatibilityMode: 'auto', streamWarmup: true },
        });
        didManagerRef.current = manager;
        await manager.connect();
        if (!cancelled) setDidReady(true);
      } catch (error) { console.error('Executive lip-sync avatar unavailable', error); }
    }
    // Connect the optional video provider only when the user explicitly starts it.
    // Avoid blocking initial voice-room interaction with a third-party connection.
    return () => {
      cancelled = true;
      if (manager?.disconnect) void manager.disconnect().catch(() => undefined);
      didManagerRef.current = null;
    };
  }, [avatarRequested]);

  function stopListening() {
    try { recognitionRef.current?.abort?.(); } catch {}
    try { recognitionRef.current?.stop(); } catch {}
    recognitionRef.current = null;
    setListening(false);
  }

  function releaseEvaSpeech() {
    const speech = evaSpeechRef.current;
    if (!speech) return;
    evaSpeechRef.current = null;
    speech.abort.abort();
    if (speech.audio) {
      speech.audio.onended = speech.audio.onerror = speech.audio.ontimeupdate = null;
      speech.audio.pause();
      speech.audio.removeAttribute('src');
      speech.audio.load();
    }
    if (speech.url) URL.revokeObjectURL(speech.url);
  }

  function stopSpeaking() {
    releaseEvaSpeech();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    speakingRef.current = false;
    try { bargeInRef.current?.abort?.(); } catch {}
    try { bargeInRef.current?.stop(); } catch {}
    bargeInRef.current = null;
    setSpeakingName('');
  }

  function resumeHandsFree(delay = 450) {
    if (!handsFreeRef.current || busyRef.current || speakingRef.current) return;
    if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current);
    restartTimerRef.current = window.setTimeout(() => {
      restartTimerRef.current = null;
      if (handsFreeRef.current && !busyRef.current && !speakingRef.current && !recognitionRef.current) startListening(true);
    }, delay);
  }

  function listenForStopWhileSpeaking() {
    if (!handsFreeRef.current) return;
    const SpeechRecognitionConstructor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionConstructor) return;
    try { bargeInRef.current?.abort?.(); } catch {}
    const recognition = new SpeechRecognitionConstructor() as BrowserSpeechRecognition;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.onresult = (event: any) => {
      let heard = '';
      for (let i = event.resultIndex || 0; i < (event.results?.length || 0); i += 1) {
        heard += ' ' + (event.results?.[i]?.[0]?.transcript || '');
      }
      if (/\b(stop|stop talking|quiet|be quiet|pause|hold on|wait)\b/i.test(heard)) {
        stopSpeaking();
        setReply('Stopped. I’m listening.');
        window.setTimeout(() => startListening(true), 120);
      }
    };
    recognition.onerror = () => {};
    recognition.onend = () => {
      if (bargeInRef.current === recognition) bargeInRef.current = null;
      if (handsFreeRef.current && speakingRef.current) window.setTimeout(listenForStopWhileSpeaking, 120);
    };
    bargeInRef.current = recognition;
    try { recognition.start(); } catch { bargeInRef.current = null; }
  }

  async function speakEva(text: string) {
    const speech: NonNullable<typeof evaSpeechRef.current> = { abort: new AbortController() };
    evaSpeechRef.current = speech;
    speakingRef.current = true;
    setSpeakingName('Eva');
    const finish = (failed = false) => {
      if (evaSpeechRef.current !== speech) return;
      stopSpeaking();
      if (failed) setEvaVoiceError('Eva’s audio couldn’t play. You can still read her reply or try again.');
      resumeHandsFree(350);
    };

    const timeout = window.setTimeout(() => speech.abort.abort(), 20_000);
    try {
      const response = await fetch('/api/voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ executive: 'Eva', text: text.slice(0, 3800) }),
        signal: speech.abort.signal,
      });
      if (!response.ok || !response.headers.get('Content-Type')?.startsWith('audio/')) {
        throw new Error('Eva’s voice service did not return audio.');
      }
      const blob = await response.blob();
      if (evaSpeechRef.current !== speech) return;
      speech.url = URL.createObjectURL(blob);
      const audio = new Audio(speech.url);
      speech.audio = audio;
      audio.ontimeupdate = () => setSpeechBeat((beat) => beat + 1);
      audio.onended = () => finish();
      audio.onerror = () => finish(true);
      await audio.play();
      if (evaSpeechRef.current === speech) listenForStopWhileSpeaking();
    } catch {
      finish(true);
    } finally {
      window.clearTimeout(timeout);
    }
  }

  async function speak(executive: Executive, text: string) {
    setEvaVoiceError('');
    const isEva = executive.name === 'Eva';
    if (!voiceEnabled || (!isEva && !speechSupported) || !text.trim()) {
      resumeHandsFree();
      return;
    }

    stopListening();
    if (isEva || evaSpeechRef.current) stopSpeaking();
    if (didReady && didManagerRef.current?.speak) {
      speakingRef.current = true;
      setSpeakingName(executive.name);
      listenForStopWhileSpeaking();
      try {
        await didManagerRef.current.speak({
          type: 'text',
          input: text.trim().slice(0, 3800),
          sentiment: 'friendly',
          // Lip sync uses D-ID's voice provider rather than browser or OpenAI audio.
          ...(isEva ? { provider: { type: 'microsoft', voice_id: 'en-US-JennyNeural' } } : {}),
        });
      } catch (error) {
        if (!isEva) throw error;
        setEvaVoiceError('Eva’s live avatar voice couldn’t play. Try again.');
      } finally {
        speakingRef.current = false;
        try { bargeInRef.current?.abort?.(); } catch {}
        bargeInRef.current = null;
        setSpeakingName('');
        resumeHandsFree(300);
      }
      return;
    }
    if (isEva) {
      await speakEva(text.trim());
      return;
    }
    if (!speechSupported) { resumeHandsFree(); return; }
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const voice = findVoice(executive.name, voices);
    const settings = voiceSettings[executive.name] ?? { rate: 1, pitch: 1 };

    if (voice) utterance.voice = voice;
    utterance.rate = settings.rate;
    utterance.pitch = settings.pitch;
    utterance.volume = 1;
    utterance.onstart = () => {
      speakingRef.current = true;
      setSpeakingName(executive.name);
      listenForStopWhileSpeaking();
    };
    utterance.onboundary = () => setSpeechBeat((beat) => beat + 1);
    utterance.onend = () => {
      speakingRef.current = false;
      try { bargeInRef.current?.abort?.(); } catch {}
      bargeInRef.current = null;
      setSpeakingName('');
      resumeHandsFree(350);
    };
    utterance.onerror = () => {
      speakingRef.current = false;
      try { bargeInRef.current?.abort?.(); } catch {}
      bargeInRef.current = null;
      setSpeakingName('');
      resumeHandsFree(500);
    };
    window.speechSynthesis.speak(utterance);
  }

  function selectAndIntroduce(executive: Executive) {
    stopListening();
    historyRef.current = [];
    setSelectedName(executive.name);
    const intro = introFor(executive);
    setReply(intro);
    speak(executive, intro);
  }

  function startListening(autoSend = false) {
    if (!handsFreeRef.current && autoSend) return;
    if (busyRef.current || speakingRef.current || recognitionRef.current) return;
    const SpeechRecognitionConstructor =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionConstructor) {
      setRecognitionSupported(false);
      setReply('Voice input is not available in this browser. You can still type your question below.');
      return;
    }

    stopListening();
    const recognition = new SpeechRecognitionConstructor() as BrowserSpeechRecognition;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim() ?? '';
      setListening(false);
      if (!transcript) {
        resumeHandsFree();
        return;
      }
      setInput(transcript);
      if (autoSend || handsFreeRef.current) void askExecutive(transcript);
    };
    recognition.onerror = (event: any) => {
      setListening(false);
      if (event?.error === 'not-allowed' || event?.error === 'service-not-allowed') {
        setReply('Microphone permission is blocked. Allow microphone access for this site, then turn Hands-Free back on.');
        handsFreeRef.current = false;
        setHandsFree(false);
        return;
      }
      if (handsFreeRef.current && event?.error !== 'aborted') resumeHandsFree(700);
    };
    recognition.onend = () => {
      setListening(false);
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      if (handsFreeRef.current && !busyRef.current && !speakingRef.current) resumeHandsFree(500);
    };
    recognitionRef.current = recognition;
    try {
      setListening(true);
      recognition.start();
    } catch {
      setListening(false);
    }
  }

  async function askExecutive(questionOverride?: string) {
    const question = (questionOverride ?? input).trim();
    if (!question || busyRef.current) return;

    stopListening();
    busyRef.current = true;
    setBusy(true);
    setReply('');
    try {
      const messages: ChatMessage[] = [...historyRef.current.slice(-18), { role: 'user', content: question }];
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ executive: selected.name, messages }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) throw new Error(data.error || `${selected.name} could not answer right now.`);
      historyRef.current = [...messages, { role: 'assistant' as const, content: data.reply }].slice(-20);
      setReply(data.reply);
      setInput('');
      busyRef.current = false;
      setBusy(false);
      speak(selected, data.reply);
      return;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'The executive voice room is temporarily unavailable.';
      setReply(message);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
    resumeHandsFree(700);
  }

  function toggleHandsFree() {
    const next = !handsFreeRef.current;
    handsFreeRef.current = next;
    setHandsFree(next);
    if (!next) {
      stopListening();
      setReply((current) => current || 'Hands-Free is off.');
      return;
    }
    if (!recognitionSupported) {
      handsFreeRef.current = false;
      setHandsFree(false);
      setReply('This browser does not expose speech recognition. Try Chrome on Android or type your question instead.');
      return;
    }
    stopSpeaking();
    setReply(`Hands-Free is on. I am listening for your question to ${selected.name}.`);
    window.setTimeout(() => startListening(true), 80);
  }

  const isSelectedSpeaking = speakingName === selected.name;

  return (
    <main className="avatar-room">
      <div className="avatar-room-shell">
        <header className="avatar-room-header">
          <div>
            <div className="avatar-room-brand">ARIDON</div>
            <h1>Hands-Free Executive Room</h1>
            <p>Choose an executive, speak naturally, and hear the answer out loud. Hands-Free automatically listens again after each spoken response.</p>
          </div>
          <div className="avatar-room-header-actions">
            <button className={`handsfree-toggle ${handsFree ? 'on' : ''}`} onClick={toggleHandsFree}>
              {handsFree ? '🎙 Hands-Free On' : '🎙 Start Hands-Free'}
            </button>
            <button
              className={`voice-toggle ${voiceEnabled ? 'on' : ''}`}
              onClick={() => {
                if (voiceEnabled) stopSpeaking();
                setVoiceEnabled((enabled) => !enabled);
              }}
            >
              {voiceEnabled ? '🔊 Voice On' : '🔇 Voice Off'}
            </button>
            <Link href="/" className="avatar-back-link">← Dashboard</Link>
          </div>
        </header>

        <section className="avatar-stage">
          <div className={`avatar-feature ${isSelectedSpeaking ? 'is-speaking' : ''}`}>
            <div className="avatar-feature-image-wrap" style={{ '--avatar-color': selected.color } as React.CSSProperties}>
              <video ref={videoRef} autoPlay playsInline className="avatar-feature-image avatar-live-video" style={{ display: didReady ? 'block' : 'none' }} aria-label={`Live lip-synced ${selected.name} avatar`} />
              {!didReady && <div className="avatar-live-portrait"><img src={selected.avatar} alt={`${selected.name}, ${selected.role}`} className="avatar-feature-image" /></div>}
              <div className="avatar-speaking-ring" />
              <div className="avatar-wave" aria-hidden="true"><span /><span /><span /><span /><span /></div>
              {isSelectedSpeaking && <div className="avatar-speaking-label">Speaking</div>}
            </div>
            <div className="avatar-feature-copy">
              <div className="avatar-online">● Online</div>
              <h2>{selected.name}</h2>
              <div className="avatar-role">{selected.role}</div>
              <p>{selected.tagline}</p>
              <div className="avatar-expertise">
                {selected.expertise.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="avatar-feature-actions">
                <button className="avatar-secondary" onClick={() => setAvatarRequested(true)} disabled={avatarRequested}>{avatarRequested ? (didReady ? 'Avatar connected' : 'Connecting avatar…') : 'Enable live avatar'}</button>
                <button className="avatar-primary" onClick={() => selectAndIntroduce(selected)}>▶ Hear {selected.name}</button>
                <button className={`avatar-mic ${listening ? 'listening' : ''}`} onClick={() => startListening(false)}>
                  {listening ? 'Listening…' : '🎙 Dictate'}
                </button>
                <button className="avatar-secondary" onClick={() => { handsFreeRef.current = false; setHandsFree(false); stopSpeaking(); stopListening(); if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current); }}>■ Stop</button>
              </div>
            </div>
          </div>

          <div className="avatar-conversation">
            <div className="avatar-conversation-head">
              <div>
                <h3>Talk with {selected.name}</h3>
                <p>{handsFree ? 'Hands-Free loop active: listen → answer → speak → listen again.' : 'Type, dictate, or turn on Hands-Free.'}</p>
              </div>
              <div className={`voice-status ${listening ? 'listening' : isSelectedSpeaking ? 'speaking' : handsFree ? 'ready' : ''}`}>
                {listening ? '● Listening' : isSelectedSpeaking ? '● Speaking' : handsFree ? '● Ready' : '● Manual'}
              </div>
            </div>
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={`Ask ${selected.name} about Aridon, AWG-1000, finance, strategy, engineering, risk, revenue, or outreach…`}
              onKeyDown={(event) => {
                if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') void askExecutive();
              }}
            />
            <button className="avatar-primary avatar-ask" onClick={() => void askExecutive()} disabled={busy || !input.trim()}>
              {busy ? `${selected.name} is thinking…` : `Ask ${selected.name} and Speak Answer`}
            </button>
            <div className="avatar-reply" aria-live="polite">
              {reply || `Tap “Hear ${selected.name}” for an introduction, dictate one question, or turn on Hands-Free.`}
            </div>
            {selected.name === 'Eva' && evaVoiceError && <div className="avatar-browser-note" role="status">{evaVoiceError}</div>}
            {selected.name !== 'Eva' && !speechSupported && <div className="avatar-browser-note">This browser does not expose speech synthesis. Written answers will still work.</div>}
            {!recognitionSupported && <div className="avatar-browser-note">This browser does not expose speech recognition. Spoken answers still work, but voice input needs a supported browser.</div>}
            <div className="avatar-sync-note">Portrait motion is synchronized to browser speech events. The restored code does not claim phoneme-level mouth reshaping from a static photo.</div>
          </div>
        </section>

        <section className="avatar-grid" aria-label="Aridon executive avatars">
          {executives.map((executive) => {
            const active = executive.name === selected.name;
            const speaking = executive.name === speakingName;
            return (
              <button
                key={executive.id}
                className={`avatar-card ${active ? 'active' : ''} ${speaking ? 'is-speaking' : ''}`}
                style={{ '--avatar-color': executive.color } as React.CSSProperties}
                onClick={() => selectAndIntroduce(executive)}
              >
                <div className="avatar-card-image-wrap">
                  <img src={executive.avatar} alt="" className="avatar-card-image" />
                  <div className="avatar-card-wave" aria-hidden="true"><span /><span /><span /></div>
                </div>
                <div className="avatar-card-copy">
                  <strong>{executive.name}</strong>
                  <span>{executive.abbr} · {executive.role}</span>
                  <small>{speaking ? 'Speaking now' : active && listening ? 'Listening now' : 'Tap to talk'}</small>
                </div>
              </button>
            );
          })}
        </section>
      </div>
    </main>
  );
}
