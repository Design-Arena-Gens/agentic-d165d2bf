"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const toneDescriptors = {
  inspirational: ["emotive storytelling", "uplift key takeaways", "spotlight transformation"],
  conversational: ["speak like a trusted friend", "invite personal reflection", "keep cadence relaxed"],
  authoritative: ["drive confidence", "reference data points", "highlight credibility"],
  cinematic: ["paint vivid imagery", "use dynamic pacing", "infuse dramatic pauses"],
  educational: ["explain concepts patiently", "layer insights step-by-step", "reinforce retention hooks"]
};

const paceSettings = {
  relaxed: { multiplier: 1.05, wpm: 130, cadence: "Deliberate and thoughtful" },
  balanced: { multiplier: 1, wpm: 150, cadence: "Even, confident pace" },
  energetic: { multiplier: 0.95, wpm: 165, cadence: "Upbeat with punchy transitions" },
  documentary: { multiplier: 1.08, wpm: 140, cadence: "Narrative with cinematic pauses" }
};

const blueprint = [
  {
    key: "arrival",
    title: "Arrival + Hook",
    minutes: 5,
    objective: "Welcome listeners, state the promise, and set expectations."
  },
  {
    key: "context",
    title: "Context Framing",
    minutes: 10,
    objective: "Ground the audience with relatable context and shared vocabulary."
  },
  {
    key: "pillarOne",
    title: "Pillar 1 — Core Narrative",
    minutes: 10,
    objective: "Deliver the cornerstone insight or story arc."
  },
  {
    key: "pillarTwo",
    title: "Pillar 2 — Deep Dive",
    minutes: 8,
    objective: "Explore complexity with examples, counterpoints, and nuance."
  },
  {
    key: "pillarThree",
    title: "Pillar 3 — Application",
    minutes: 8,
    objective: "Translate insight into practical action or transformation."
  },
  {
    key: "immersion",
    title: "Immersion Break",
    minutes: 8,
    objective: "Reset attention with an experiential segment, guided imagery, or interview."
  },
  {
    key: "integration",
    title: "Integration",
    minutes: 6,
    objective: "Connect threads, highlight emotional stakes, and reinforce message."
  },
  {
    key: "outro",
    title: "Outro + CTA",
    minutes: 5,
    objective: "Deliver closing resonance and call-to-action with clarity."
  }
];

function SparkleIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3L13.4722 8.52786L19 10L13.4722 11.4721L12 17L10.5279 11.4721L5 10L10.5279 8.52786L12 3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M6 18.5L6.66287 21.3371L9.5 22L6.66287 22.6629L6 25.5L5.33713 22.6629L2.5 22L5.33713 21.3371L6 18.5Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        transform="translate(5.5 -4)"
      />
    </svg>
  );
}

function ClockIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 6V12L16 14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function MicIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="9" y="3" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M5 11C5 14.3137 7.68629 17 11 17H13C16.3137 17 19 14.3137 19 11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M12 17V21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9 21H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BoltIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M13 2L4 14H11L11 22L20 10H13L13 2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PauseIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" />
      <rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" />
    </svg>
  );
}

function PlayIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M7 5.5V18.5L18 12L7 5.5Z" fill="currentColor" />
    </svg>
  );
}

function StopIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
    </svg>
  );
}

function createTimestamp() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatSeconds(total) {
  const minutes = Math.floor(total / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (total % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function buildSegments({ topic, audience, tone, pace }) {
  const { multiplier } = paceSettings[pace];
  const baseDurations = blueprint.map((segment) => segment.minutes);
  const initialDurations = baseDurations.map((base) => Math.max(4, Math.round(base * multiplier)));
  const total = initialDurations.reduce((acc, val) => acc + val, 0);
  const diff = 60 - total;

  if (diff !== 0) {
    const adjust = diff > 0 ? 1 : -1;
    let remaining = Math.abs(diff);
    while (remaining > 0) {
      for (let i = 0; i < initialDurations.length && remaining > 0; i += 1) {
        if (adjust < 0 && initialDurations[i] <= 4) {
          continue;
        }
        initialDurations[i] += adjust;
        remaining -= 1;
      }
    }
  }

  const descriptiveTone = toneDescriptors[tone] ?? toneDescriptors.conversational;
  const narrativeFlair = descriptiveTone.join(", ");

  return blueprint.map((segment, index) => {
    const duration = initialDurations[index];
    const points = generateTalkingPoints(segment.key, {
      topic,
      audience,
      tone,
      narrativeFlair
    });

    return {
      ...segment,
      duration,
      keyMoments: points
    };
  });
}

function generateTalkingPoints(key, context) {
  const { topic, audience, tone, narrativeFlair } = context;
  const shared = [
    `Center the perspective of ${audience.toLowerCase() || "your listener"}.`,
    `Honor the tone with ${narrativeFlair}.`
  ];

  switch (key) {
    case "arrival":
      return [
        `Deliver a cinematic hook that frames why ${topic} matters right now.`,
        `Promise a one-hour journey tailored to ${audience}.`,
        ...shared.slice(0, 1)
      ];
    case "context":
      return [
        `Define the core tension surrounding ${topic}.`,
        `Map the stakes for ${audience} with a clear emotional arc.`,
        shared[1]
      ];
    case "pillarOne":
      return [
        `Tell the signature story that embodies ${topic}.`,
        `Thread in sensory detail and pacing aligned with the ${tone} delivery.`,
        `Pose a reflective prompt for ${audience}.`
      ];
    case "pillarTwo":
      return [
        `Expose the hidden mechanics that make ${topic} powerful.`,
        `Challenge assumptions that ${audience} might hold.`,
        shared[1]
      ];
    case "pillarThree":
      return [
        `Translate insight into a framework ${audience} can act on immediately.`,
        `Offer contrasting mini-case studies showing success and risk.`,
        `Introduce a memorable mantra for anchor retention.`
      ];
    case "immersion":
      return [
        `Guide a sensory exercise that lets ${audience} feel the change.`,
        `Shift sonic texture (ambient soundscape, interview clip, or silence).`,
        `Invite note-taking or reflection time.`
      ];
    case "integration":
      return [
        `Tie all threads to one resonant theme about ${topic}.`,
        `Re-state the promise and confirm how ${audience} now transforms.`,
        `Deliver three anchor phrases for replay value.`
      ];
    case "outro":
      return [
        `Plant the closing line that lingers beyond the hour.`,
        `Clarify the call-to-action crafted for ${audience}.`,
        `Set expectations for what arrives after this voiceover experience.`
      ];
    default:
      return shared;
  }
}

function createScript(segments, { topic, audience, tone, pace }) {
  const { wpm, cadence } = paceSettings[pace];
  const descriptor = toneDescriptors[tone] ?? toneDescriptors.conversational;

  const header = [
    `VOICE SIGNATURE: ${tone.toUpperCase()} · ${cadence} · Target ${wpm} WPM`,
    `AUDIENCE: ${audience}`,
    `TOPIC FOCUS: ${topic}`,
    "",
    "STRUCTURED SCRIPT OUTLINE"
  ].join("\n");

  const body = segments
    .map((segment, idx) => {
      const cues = segment.keyMoments
        .map((point, index) => `    • (${index + 1}) ${point}`)
        .join("\n");

      const transitions = idx < segments.length - 1 ? `Transition Cue: ${buildTransition(segment, segments[idx + 1])}` : "Transition Cue: Land in a soft fade with music swell.";

      return [
        `Segment ${idx + 1}: ${segment.title} · ${segment.duration} minutes`,
        `Primary Objective: ${segment.objective}`,
        `Delivery Notes: Emphasize ${descriptor[idx % descriptor.length]}.`,
        "Key Moments:",
        cues,
        transitions,
        ""
      ].join("\n");
    })
    .join("\n");

  return `${header}\n\n${body}`.trim();
}

function buildTransition(current, next) {
  if (!next) return "Hold a reflective beat and fade to outro music.";
  return `Bridge from "${current.title}" into "${next.title}" by previewing how it equips listeners for ${next.title.toLowerCase()}.`;
}

function craftAnalysis(segments, { pace, tone }) {
  const totalImmersive = segments.filter((seg) => ["immersion", "integration"].includes(seg.key)).reduce((sum, seg) => sum + seg.duration, 0);
  const pacingNote =
    pace === "energetic"
      ? "Keep micro-pauses intentional so the energetic pace never feels rushed."
      : pace === "relaxed"
        ? "Allow silence to breathe—listeners need space to internalize each reveal."
        : pace === "documentary"
          ? "Lean into cinematic beds and dynamic room tone layers."
          : "Maintain even tempo while boosting inflection on transitions.";

  const immersionNote =
    totalImmersive >= 14
      ? "Immersion windows exceed the 12-minute baseline—use them for experiential storytelling."
      : "Consider extending the immersion or integration sections if you want deeper listener embodiment.";

  return [
    `The flow balances narration and application with ${totalImmersive} minutes reserved for immersive moments.`,
    pacingNote,
    immersionNote,
    `Thread the ${tone} tone through anchor phrases and sonic motifs for cohesion.`
  ].join(" ");
}

function CoachCard({ title, description }) {
  return (
    <div className="coach-card">
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}

function SessionLog({ entries }) {
  return (
    <div className="session-log">
      {entries.map((entry, idx) => (
        <div key={`${entry.time}-${idx}`} className="session-log-entry">
          <strong>{entry.time}</strong> — {entry.note}
        </div>
      ))}
    </div>
  );
}

function OutlineTimeline({ segments }) {
  return (
    <ul className="timeline">
      {segments.map((segment, index) => (
        <li key={segment.key}>
          <strong>
            {index + 1}. {segment.title}
          </strong>
          <span>
            <ClockIcon size={16} /> {segment.duration} minutes
          </span>
          <p className="subtitle">{segment.objective}</p>
          <div className="chip-row">
            {segment.keyMoments.map((moment, idx) => (
              <span key={idx} className="chip">
                {moment}
              </span>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  const [topic, setTopic] = useState("Designing a transformative one-hour voiceover experience");
  const [audience, setAudience] = useState("Creative storytellers crafting immersive audio");
  const [tone, setTone] = useState("cinematic");
  const [pace, setPace] = useState("balanced");
  const [planReady, setPlanReady] = useState(false);
  const [segments, setSegments] = useState([]);
  const [script, setScript] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [sessionLog, setSessionLog] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function logEvent(note) {
    setSessionLog((prev) => [{ time: createTimestamp(), note }, ...prev].slice(0, 25));
  }

  function generatePlan() {
    const detail = {
      topic: topic.trim(),
      audience: audience.trim(),
      tone,
      pace
    };

    const generatedSegments = buildSegments(detail);
    const generatedScript = createScript(generatedSegments, detail);
    const generatedAnalysis = craftAnalysis(generatedSegments, detail);

    setSegments(generatedSegments);
    setScript(generatedScript);
    setAnalysis(generatedAnalysis);
    setPlanReady(true);
    logEvent(`Generated a fresh 60-minute architecture for "${detail.topic}".`);
  }

  function handleStart() {
    if (isRunning) return;
    setIsRunning(true);
    logEvent("Session timer engaged.");
    timerRef.current = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
  }

  function handlePause() {
    if (!isRunning) return;
    setIsRunning(false);
    logEvent("Session timer paused.");
    clearInterval(timerRef.current);
  }

  function handleReset() {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setElapsedSeconds(0);
    logEvent("Session timer reset.");
  }

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
    };
  }, []);

  const headlineSummary = useMemo(() => {
    if (!planReady) {
      return "Map your hour-long voiceover into a cinematic journey with deliberate pacing, immersive segments, and guided prompts.";
    }
    const immersionMinutes = segments
      .filter((segment) => ["immersion", "integration"].includes(segment.key))
      .reduce((sum, seg) => sum + seg.duration, 0);
    return `Your hour now breathes through ${segments.length} crafted movements with ${immersionMinutes} minutes dedicated to immersion and integration.`;
  }, [planReady, segments]);

  function speakPreview() {
    if (!speechSupported || !script) return;
    if (typeof window === "undefined") return;
    const synthesis = window.speechSynthesis;
    synthesis.cancel();
    const preview = script.split("\n").slice(0, 12).join(" ");
    const utterance = new SpeechSynthesisUtterance(preview);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    logEvent("Preview narration triggered via Speech Synthesis.");
    synthesis.speak(utterance);
  }

  function stopPreview() {
    if (!speechSupported) return;
    if (typeof window === "undefined") return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    logEvent("Preview narration cancelled.");
  }

  return (
    <main className="container">
      <section className="glass hero">
        <div className="badges">
          <span className="tag">
            <SparkleIcon size={18} /> Voiceover Architect
          </span>
          <span className="tag">
            <MicIcon size={16} /> Agent Mode
          </span>
        </div>
        <h1>Agent for a One-Hour Voiceover Experience</h1>
        <p>{headlineSummary}</p>
        <div className="stepper">
          <div className="step">
            <span>1</span> Configure tonal DNA
          </div>
          <div className="step">
            <span>2</span> Generate the 60-minute blueprint
          </div>
          <div className="step">
            <span>3</span> Record with precision coaching
          </div>
        </div>
      </section>

      <section className="grid two">
        <div className="panel">
          <h2>
            <SparkleIcon size={22} /> Voiceover Briefing
          </h2>
          <p>Define the narrative DNA so the agent can build a long-form flow that remains immersive end-to-end.</p>
          <div className="flex-col">
            <div className="input-group">
              <label htmlFor="topic">Voiceover topic or show title</label>
              <input id="topic" value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="Enter the core theme you want to explore" />
            </div>
            <div className="input-group">
              <label htmlFor="audience">Primary audience description</label>
              <input id="audience" value={audience} onChange={(event) => setAudience(event.target.value)} placeholder="Who is tuning in? e.g. Solo creators, design leads, communities" />
            </div>
            <div className="grid two">
              <div className="input-group">
                <label htmlFor="tone">Tonal palette</label>
                <select id="tone" value={tone} onChange={(event) => setTone(event.target.value)}>
                  <option value="cinematic">Cinematic · immersive</option>
                  <option value="inspirational">Inspirational · uplifting</option>
                  <option value="authoritative">Authoritative · confident</option>
                  <option value="conversational">Conversational · intimate</option>
                  <option value="educational">Educational · patient</option>
                </select>
              </div>
              <div className="input-group">
                <label htmlFor="pace">Pacing preference</label>
                <select id="pace" value={pace} onChange={(event) => setPace(event.target.value)}>
                  <option value="balanced">Balanced (150 WPM)</option>
                  <option value="relaxed">Relaxed cinematic (130 WPM)</option>
                  <option value="energetic">Energetic (165 WPM)</option>
                  <option value="documentary">Documentary narrator (140 WPM)</option>
                </select>
              </div>
            </div>
          </div>
          <div className="controls">
            <button onClick={generatePlan}>
              <BoltIcon size={18} /> Generate 60-minute plan
            </button>
            <button className="secondary" onClick={() => logEvent("Captured a custom note for future adjustments.")}>
              <MicIcon size={16} /> Log a note
            </button>
          </div>
        </div>

        <div className="panel">
          <h2>
            <ClockIcon size={22} /> Session Timer
          </h2>
          <p>Track your production window and maintain momentum through the full 60-minute capture.</p>
          <div className="card">
            <h3>Live Counter</h3>
            <div className="callout">
              <ClockIcon size={18} />
              <strong>{formatSeconds(elapsedSeconds)}</strong>
              <span className="subtitle">{isRunning ? "Recording in motion" : "Standing by"}</span>
            </div>
            <div className="controls">
              <button onClick={handleStart}>
                <PlayIcon size={16} /> Start
              </button>
              <button className="secondary" onClick={handlePause}>
                <PauseIcon size={16} /> Pause
              </button>
              <button className="danger" onClick={handleReset}>
                <StopIcon size={16} /> Reset
              </button>
            </div>
          </div>
          <div className="card">
            <h3>Session Activity</h3>
            <SessionLog entries={sessionLog} />
          </div>
        </div>
      </section>

      <section className="grid two" style={{ marginTop: "2rem" }}>
        <div className="panel">
          <h2>
            <MicIcon size={20} /> Narrative Timeline
          </h2>
          {!planReady ? (
            <div className="analysis-box">Generate the plan to reveal a segment-by-segment timeline calibrated to your tone and pacing.</div>
          ) : (
            <OutlineTimeline segments={segments} />
          )}
        </div>

        <div className="panel">
          <h2>
            <SparkleIcon size={20} /> Script Blueprint
          </h2>
          {!planReady ? (
            <div className="analysis-box">Once generated, you receive a structured script blueprint with delivery notes, pacing cues, and transitions.</div>
          ) : (
            <>
              <p className="subtitle">Refine this draft, layer your stories, and extend with host-specific color.</p>
              <div className="outline-preview">{script}</div>
            </>
          )}
          {speechSupported && planReady && (
            <div className="audio-preview">
              <button onClick={isSpeaking ? stopPreview : speakPreview} className={isSpeaking ? "danger" : ""}>
                {isSpeaking ? <StopIcon size={16} /> : <PlayIcon size={16} />} {isSpeaking ? "Stop Preview" : "Preview Intro Voice"}
              </button>
              <span className="subtitle">Uses your browser&apos;s speech synthesis for a quick energy check.</span>
            </div>
          )}
        </div>
      </section>

      <section className="panel" style={{ marginTop: "2rem" }}>
        <h2>
          <SparkleIcon size={20} /> Agent Insights & Coaching
        </h2>
        {planReady ? (
          <>
            <div className="analysis-box">{analysis}</div>
            <div className="coach-grid" style={{ marginTop: "1.2rem" }}>
              <CoachCard title="Vocal Warmup" description="Run a five-minute articulation warmup and breath ladder so transitions stay clean across the hour." />
              <CoachCard title="Energy Mapping" description="Flag where you need to spike energy—usually at the start of each new pillar and the closing CTA." />
              <CoachCard title="Sound Design" description="Sketch ambient textures for immersion segments; incorporate room tone and light music beds." />
              <CoachCard title="Audience Re-engagement" description="Prep questions to pull listeners back in at the 32 and 45-minute marks to counter fatigue." />
            </div>
          </>
        ) : (
          <div className="analysis-box">Generate your blueprint to unlock targeted coaching notes based on tone, pacing, and immersion balance.</div>
        )}
      </section>
    </main>
  );
}
