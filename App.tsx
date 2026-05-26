import React, { useState } from "react";

// ── 타입 정의 ───────────────────────────────────────────────────
interface SongData {
  album: string;
  spotify: string;
  reason: string;
  alt_reason: string;
  tag: string;
}

interface RankedSong extends SongData {
  title: string;
  score: number;
}

interface Result {
  headline: string;
  main: RankedSong;
  alt: RankedSong | null;
}

interface QuestionOption {
  value: string;
  label: string;
  icon: string;
}

interface Question {
  id: string;
  emoji: string;
  question: string;
  sub: string;
  options: QuestionOption[];
}

interface AlbumColor {
  bg: string;
  border: string;
  text: string;
}

// ── 아일릿 공식 곡 데이터 (4개 앨범) ───────────────────────────
const ILLIT_SONGS: Record<string, SongData> = {
  // ── Super Real Me ──────────────────────────────────────────
  "Magnetic": {
    album: "Super Real Me",
    spotify: "https://open.spotify.com/track/2tcBaVNHPGW3NdiDPQRaCV",
    reason: "설레는 감정을 꽉 잡아주는 중독적인 비트가 지금 딱이야!",
    alt_reason: "두근거리는 그 느낌, Magnetic이 완벽하게 표현해줄 거야",
    tag: "#설렘 #중독적 #두근두근",
  },
  "Lucky Girl Syndrome": {
    album: "Super Real Me",
    spotify: "https://open.spotify.com/track/3HbG1FJbNNfFfEVH6lLqAj",
    reason: "나 자신을 사랑하는 지금, 이 노래가 딱 맞아!",
    alt_reason: "러키걸 바이브로 오늘 하루 기분 업시켜봐!",
    tag: "#자신감 #러키걸 #긍정에너지",
  },
  "My World": {
    album: "Super Real Me",
    spotify: "https://open.spotify.com/track/2pBuMiGYhNHMM9pVrHFVs3",
    reason: "혼자만의 세계에 빠지고 싶을 때 이 노래가 최고야",
    alt_reason: "감성 충전이 필요한 지금, My World가 딱!",
    tag: "#감성 #혼자만의시간 #잔잔함",
  },
  "Midnight Fiction": {
    album: "Super Real Me",
    spotify: "https://open.spotify.com/track/6X8ySHpuWH0hy0OVsZ7B0j",
    reason: "밤의 감성을 완벽하게 담아낸 노래, 지금 분위기에 딱!",
    alt_reason: "조용히 감정을 정리하고 싶을 때 Midnight Fiction이야",
    tag: "#밤감성 #몽환적 #깊은감정",
  },

  // ── I'LL LIKE YOU ──────────────────────────────────────────
  "Cherish (My Love)": {
    album: "I'LL LIKE YOU",
    spotify: "https://open.spotify.com/search/ILLIT%20Cherish%20My%20Love",
    reason: "소중한 감정을 따뜻하게 감싸주는 노래야 🌸",
    alt_reason: "몽글몽글한 감성에 체리쉬가 잘 어울릴 것 같아!",
    tag: "#몽글몽글 #따뜻함 #감성",
  },
  "IYKYK (If You Know You Know)": {
    album: "I'LL LIKE YOU",
    spotify: "https://open.spotify.com/search/ILLIT%20IYKYK",
    reason: "아는 사람만 아는 그 설레는 감정, 이 노래가 딱이야!",
    alt_reason: "IYKYK, 그 비밀스러운 두근거림을 담은 노래야",
    tag: "#설렘 #비밀 #두근거림",
  },
  "Tick-Tack": {
    album: "I'LL LIKE YOU",
    spotify: "https://open.spotify.com/search/ILLIT%20Tick-Tack",
    reason: "경쾌하고 통통 튀는 에너지로 기분 올려줄 거야!",
    alt_reason: "신나는 Tick-Tack으로 기분 전환 어때?",
    tag: "#경쾌함 #통통튀는 #신남",
  },

  // ── bomb ───────────────────────────────────────────────────
  "Billyeoon Goyangi (Do the Dance)": {
    album: "bomb",
    spotify: "https://open.spotify.com/search/ILLIT%20Billyeoon%20Goyangi",
    reason: "같이 춤추고 싶어지는 귀엽고 신나는 노래야! 🐱",
    alt_reason: "빌려온 고양이처럼 귀엽고 발랄한 이 노래 어때?",
    tag: "#귀여움 #신남 #댄스",
  },
  "jellyous": {
    album: "bomb",
    spotify: "https://open.spotify.com/search/ILLIT%20jellyous",
    reason: "질투 나는 그 감정을 젤리처럼 달콤하게 표현했어!",
    alt_reason: "누군가가 자꾸 신경 쓰일 때 딱인 노래야",
    tag: "#질투 #달콤함 #짝사랑",
  },
  "oops!": {
    album: "bomb",
    spotify: "https://open.spotify.com/search/ILLIT%20oops",
    reason: "실수처럼 빠져들어 버린 그 감정, oops! 🫣",
    alt_reason: "어쩌다 좋아지고 말았을 때 이 노래 딱이야!",
    tag: "#설렘 #귀여운실수 #두근두근",
  },

  // ── MAMIHLAPINATAPAI ───────────────────────────────────────
  "It's Me": {
    album: "MAMIHLAPINATAPAI",
    spotify: "https://open.spotify.com/search/ILLIT%20It%27s%20Me",
    reason: "나답게 당당하게, 지금 이 순간 딱 맞는 노래야!",
    alt_reason: "자신감 넘치는 나를 위한 노래, It's Me!",
    tag: "#자신감 #당당함 #나다움",
  },
  "paw, paw!": {
    album: "MAMIHLAPINATAPAI",
    spotify: "https://open.spotify.com/search/ILLIT%20paw%20paw",
    reason: "귀엽고 사랑스러운 에너지가 넘치는 노래야! 🐾",
    alt_reason: "paw paw! 귀여운 에너지로 기분 올려봐!",
    tag: "#귀여움 #사랑스러움 #발랄함",
  },
  "Mamihlapinatapai": {
    album: "MAMIHLAPINATAPAI",
    spotify: "https://open.spotify.com/search/ILLIT%20Mamihlapinatapai",
    reason: "말 못 하고 서로 눈만 마주치는 그 설레는 순간이야 👀",
    alt_reason: "말하지 않아도 통하는 그 감정, 이 노래야",
    tag: "#눈빛 #설렘 #말못하는감정",
  },
};

// ── 점수 테이블 ────────────────────────────────────────────────
const SCORES: Record<string, Record<string, Record<string, number>>> = {
  mood: {
    excited: { "Magnetic": 3, "Tick-Tack": 3, "Lucky Girl Syndrome": 2, "Billyeoon Goyangi (Do the Dance)": 2, "oops!": 1 },
    tired:   { "My World": 3, "Cherish (My Love)": 3, "Midnight Fiction": 2, "Mamihlapinatapai": 1 },
    happy:   { "Lucky Girl Syndrome": 3, "It's Me": 3, "paw, paw!": 2, "Billyeoon Goyangi (Do the Dance)": 2 },
    blue:    { "Midnight Fiction": 3, "My World": 3, "Mamihlapinatapai": 2, "Cherish (My Love)": 1 },
  },
  crush: {
    yes_miss: { "Magnetic": 3, "IYKYK (If You Know You Know)": 3, "Mamihlapinatapai": 2, "oops!": 2 },
    onesided: { "jellyous": 3, "Midnight Fiction": 3, "IYKYK (If You Know You Know)": 2, "My World": 1 },
    nope:     { "It's Me": 3, "Lucky Girl Syndrome": 3, "Tick-Tack": 2, "Billyeoon Goyangi (Do the Dance)": 1 },
    want:     { "oops!": 3, "Cherish (My Love)": 3, "Magnetic": 2, "paw, paw!": 2 },
  },
  vibe: {
    dreamy: { "Mamihlapinatapai": 3, "Cherish (My Love)": 3, "Midnight Fiction": 2, "My World": 2 },
    bold:   { "Magnetic": 3, "It's Me": 3, "Tick-Tack": 2, "Lucky Girl Syndrome": 1 },
    shy:    { "IYKYK (If You Know You Know)": 3, "oops!": 3, "Cherish (My Love)": 2, "jellyous": 2 },
    free:   { "Billyeoon Goyangi (Do the Dance)": 3, "paw, paw!": 3, "Tick-Tack": 2, "Lucky Girl Syndrome": 1 },
  },
  moment: {
    room:    { "My World": 3, "Midnight Fiction": 3, "Mamihlapinatapai": 2, "Cherish (My Love)": 1 },
    outside: { "Magnetic": 3, "Tick-Tack": 3, "Lucky Girl Syndrome": 2, "It's Me": 1 },
    friend:  { "Billyeoon Goyangi (Do the Dance)": 3, "paw, paw!": 3, "Tick-Tack": 2, "oops!": 1 },
    night:   { "Midnight Fiction": 3, "Mamihlapinatapai": 3, "IYKYK (If You Know You Know)": 2, "jellyous": 2 },
  },
};

const HEADLINES: Record<string, string> = {
  excited: "두근거리는 지금 이 순간에 딱인 노래 골라왔어 💓",
  tired:   "지친 너를 토닥여줄 아일릿 노래 찾았어 🌸",
  happy:   "기분 최고인 오늘을 더 빛내줄 노래야 ✨",
  blue:    "울적한 마음을 감싸줄 노래 가져왔어 🫶",
};

const ALBUM_COLORS: Record<string, AlbumColor> = {
  "Super Real Me":    { bg: "rgba(255,133,179,0.12)", border: "#ff85b3", text: "#d4348c" },
  "I'LL LIKE YOU":    { bg: "rgba(180,130,255,0.12)", border: "#b47aff", text: "#7a30c0" },
  "bomb":             { bg: "rgba(255,180,80,0.12)",  border: "#ffb347", text: "#c07010" },
  "MAMIHLAPINATAPAI": { bg: "rgba(100,200,200,0.12)", border: "#5ecece", text: "#1a8888" },
};

const QUESTIONS: Question[] = [
  {
    id: "mood", emoji: "🌸",
    question: "오늘의 기분은 어때?",
    sub: "솔직하게 말해줘 🫶",
    options: [
      { value: "excited", label: "두근두근 설레!", icon: "💓" },
      { value: "tired",   label: "나른하고 피곤해", icon: "😪" },
      { value: "happy",   label: "기분 완전 최고야", icon: "✨" },
      { value: "blue",    label: "조금 울적한 날",  icon: "🌧️" },
    ],
  },
  {
    id: "crush", emoji: "💘",
    question: "혹시 지금 좋아하는 사람이 있어?",
    sub: "아무도 안 봐, 나만 알게 🤫",
    options: [
      { value: "yes_miss", label: "응, 자꾸 생각나",   icon: "🥺" },
      { value: "onesided", label: "짝사랑 중이야",      icon: "🙈" },
      { value: "nope",     label: "아니, 나만 사랑해", icon: "💅" },
      { value: "want",     label: "생기길 바라는 중",  icon: "🌷" },
    ],
  },
  {
    id: "vibe", emoji: "🎀",
    question: "지금 이 순간 나는?",
    sub: "가장 가까운 걸 골라봐!",
    options: [
      { value: "dreamy", label: "몽글몽글 꿈속 같아",  icon: "🍬" },
      { value: "bold",   label: "당당하고 자신 있어",  icon: "🔥" },
      { value: "shy",    label: "살짝 수줍고 떨려",    icon: "🐣" },
      { value: "free",   label: "자유롭고 신나!",      icon: "🎉" },
    ],
  },
  {
    id: "moment", emoji: "🌙",
    question: "지금 어디서 듣고 싶어?",
    sub: "음악이 흐르는 그 장면을 상상해봐 🎧",
    options: [
      { value: "room",    label: "방에서 혼자 감성에",     icon: "🛋️" },
      { value: "outside", label: "이어폰 끼고 길 걷다가", icon: "🚶‍♀️" },
      { value: "friend",  label: "친구랑 같이 신나게",    icon: "👯‍♀️" },
      { value: "night",   label: "창밖 보며 밤에 몰래",   icon: "🌃" },
    ],
  },
];

const DECO = ["🌸","✨","💫","🎀","🌷","💝","⭐","🍀"];

// ── 점수 계산 ──────────────────────────────────────────────────
function calcScores(answers: Record<string, string>): RankedSong[] {
  const totals: Record<string, number> = {};
  Object.keys(ILLIT_SONGS).forEach(t => { totals[t] = 0; });
  Object.entries(answers).forEach(([qId, val]) => {
    const row = SCORES[qId]?.[val] ?? {};
    Object.entries(row).forEach(([title, pts]) => {
      totals[title] = (totals[title] ?? 0) + pts;
    });
  });
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .map(([title, score]) => ({ title, score, ...ILLIT_SONGS[title] }));
}

// ── 스포티파이 아이콘 ──────────────────────────────────────────
function SpotifyIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
  );
}

// ── 노래 카드 ──────────────────────────────────────────────────
function SongCard({ song, isMain }: { song: RankedSong; isMain: boolean }) {
  const colors = ALBUM_COLORS[song.album] ?? ALBUM_COLORS["Super Real Me"];
  return (
    <div style={{
      background: isMain
        ? "linear-gradient(135deg,rgba(255,133,179,0.15),rgba(212,107,255,0.1))"
        : "rgba(255,255,255,0.7)",
      border: `2px solid ${isMain ? "#ff85b3" : "rgba(200,160,230,0.45)"}`,
      borderRadius: isMain ? "24px" : "20px",
      padding: isMain ? "22px 20px" : "18px 20px",
      marginBottom: "14px",
      boxShadow: isMain
        ? "0 8px 30px rgba(255,100,160,0.18)"
        : "0 4px 16px rgba(180,120,220,0.1)",
      position: "relative",
    }}>
      {isMain && <div style={{ position:"absolute", top:"14px", right:"16px", fontSize:"22px" }}>👑</div>}
      <p style={{ fontSize:"10px", fontWeight:800, letterSpacing:"0.12em", color: isMain ? "#ff85b3" : "#b07ad0", margin:"0 0 10px" }}>
        {isMain ? "✦ 오늘의 추천" : "💜 아니면 이 노래는 어때?"}
      </p>
      <p style={{ fontSize: isMain ? "1.3rem" : "1.1rem", fontWeight:900, color: isMain ? "#a01060" : "#6a2090", margin:"0 0 6px", letterSpacing:"-0.02em" }}>
        {song.title}
      </p>
      <span style={{
        display:"inline-block",
        background: colors.bg,
        border: `1px solid ${colors.border}60`,
        color: colors.text,
        fontSize:"10px", fontWeight:800,
        padding:"2px 10px", borderRadius:"99px",
        marginBottom:"10px", letterSpacing:"0.04em",
      }}>
        📀 {song.album}
      </span>
      <p style={{ fontSize: isMain ? "13px" : "12px", color: isMain ? "#8a2050" : "#7a3070", lineHeight:1.6, margin:"0 0 8px" }}>
        {isMain ? song.reason : song.alt_reason}
      </p>
      <p style={{ fontSize:"11px", color: isMain ? "#d070a0" : "#c090c0", margin:"0 0 14px", fontWeight:600 }}>
        {song.tag}
      </p>
      <a
        href={song.spotify}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display:"inline-flex", alignItems:"center", gap:"7px",
          background: isMain ? "#1DB954" : "rgba(29,185,84,0.12)",
          color: isMain ? "#fff" : "#1a9944",
          textDecoration:"none", borderRadius:"99px",
          border: isMain ? "none" : "1.5px solid rgba(29,185,84,0.4)",
          padding: isMain ? "9px 20px" : "8px 18px",
          fontSize: isMain ? "13px" : "12px", fontWeight:800,
          boxShadow: isMain ? "0 4px 16px rgba(29,185,84,0.35)" : "none",
          transition:"transform 0.15s",
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={e => (e.currentTarget.style.transform = "")}
      >
        <SpotifyIcon size={isMain ? 16 : 14} color={isMain ? "white" : "#1DB954"} />
        Spotify에서 듣기
      </a>
    </div>
  );
}

// ── 메인 컴포넌트 ──────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const floaters = Array.from({ length: 10 }, (_, i) => ({
    emoji: DECO[i % DECO.length],
    left: `${8 + i * 9}%`,
    delay: `${i * 1.1}s`,
    dur: `${6 + (i % 3) * 2}s`,
    size: 14 + (i % 4) * 4,
  }));

  const currentQ = QUESTIONS[step - 1];
  const progress = step === 0 ? 0 : step >= 5 ? 100 : ((step - 1) / QUESTIONS.length) * 100;

  function handleNext() {
    if (!selected || !currentQ) return;
    const newAnswers = { ...answers, [currentQ.id]: selected };
    setAnswers(newAnswers);
    setSelected(null);
    if (step < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      const ranked = calcScores(newAnswers);
      setResult({
        headline: HEADLINES[newAnswers.mood] ?? "지금 기분에 딱 맞는 아일릿 노래 골라왔어 🩷",
        main: ranked[0],
        alt: ranked[1] ?? null,
      });
      setStep(5);
    }
  }

  function reset() {
    setStep(0); setAnswers({}); setSelected(null); setResult(null);
  }

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(160deg,#fff0f6 0%,#fde8f0 40%,#f3e8ff 100%)",
      fontFamily:"'Apple SD Gothic Neo','Noto Sans KR',sans-serif",
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      padding:"2rem 1rem", position:"relative", overflow:"hidden",
    }}>

      {floaters.map((f, i) => (
        <div key={i} aria-hidden style={{
          position:"fixed", left:f.left, top:"-30px",
          fontSize:`${f.size}px`, opacity:0.18,
          animation:`floatDown ${f.dur} ${f.delay} linear infinite`,
          pointerEvents:"none",
        }}>{f.emoji}</div>
      ))}
      <div style={{position:"fixed",top:"-60px",right:"-60px",width:"260px",height:"260px",borderRadius:"50%",background:"radial-gradient(circle,rgba(255,150,190,0.3) 0%,transparent 70%)",pointerEvents:"none"}}/>
      <div style={{position:"fixed",bottom:"-80px",left:"-40px",width:"220px",height:"220px",borderRadius:"50%",background:"radial-gradient(circle,rgba(190,140,255,0.25) 0%,transparent 70%)",pointerEvents:"none"}}/>

      <div style={{width:"100%",maxWidth:"480px",zIndex:1}}>

        {/* Badge */}
        <div style={{textAlign:"center",marginBottom:step===0?"0":"1.2rem"}}>
          <span style={{display:"inline-block",background:"linear-gradient(135deg,#ff85b3,#d46bff)",color:"#fff",fontSize:"11px",fontWeight:800,letterSpacing:"0.12em",padding:"4px 14px",borderRadius:"99px"}}>✦ ILLIT PLAYLIST ✦</span>
        </div>

        {/* Progress */}
        {step >= 1 && step < 5 && (
          <div style={{marginBottom:"1.5rem",marginTop:"0.8rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:"12px",color:"#c48aaa",marginBottom:"6px"}}>
              <span>Q{step} / {QUESTIONS.length}</span>
              <span>{DECO[step - 1]}</span>
            </div>
            <div style={{height:"6px",background:"rgba(255,130,170,0.15)",borderRadius:"99px",overflow:"hidden"}}>
              <div style={{height:"100%",width:`${progress}%`,background:"linear-gradient(90deg,#ff85b3,#d46bff)",borderRadius:"99px",transition:"width 0.5s ease"}}/>
            </div>
          </div>
        )}

        {/* INTRO */}
        {step === 0 && (
          <div style={{textAlign:"center",animation:"fadeUp 0.6s ease",marginTop:"1rem"}}>
            <div style={{fontSize:"72px",marginBottom:"1rem",animation:"bounce 2s ease infinite"}}>🎀</div>
            <h1 style={{fontSize:"1.9rem",fontWeight:800,letterSpacing:"-0.03em",lineHeight:1.25,marginBottom:"0.6rem",color:"#d4348c"}}>나한테 딱 맞는<br/>아일릿 노래 찾기</h1>
            <p style={{color:"#c07099",fontSize:"0.95rem",lineHeight:1.75,marginBottom:"2rem"}}>질문 4개에 답하면<br/>지금 내 감정에 꼭 맞는 ILLIT 노래를<br/>찾아줄게 🩷✨</p>
            <button
              onClick={() => setStep(1)}
              style={{background:"linear-gradient(135deg,#ff85b3,#d46bff)",color:"#fff",border:"none",borderRadius:"99px",padding:"15px 44px",fontSize:"1.05rem",fontWeight:800,cursor:"pointer",boxShadow:"0 8px 28px rgba(255,100,160,0.35)",transition:"transform 0.15s,box-shadow 0.15s"}}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px) scale(1.03)"; e.currentTarget.style.boxShadow="0 14px 32px rgba(255,100,160,0.45)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 8px 28px rgba(255,100,160,0.35)"; }}
            >
              시작할게! 💌
            </button>
          </div>
        )}

        {/* QUESTIONS */}
        {step >= 1 && step <= 4 && currentQ && (
          <div key={step} style={{animation:"slideIn 0.38s cubic-bezier(.4,0,.2,1)"}}>
            <div style={{textAlign:"center",marginBottom:"1.6rem"}}>
              <div style={{fontSize:"44px",marginBottom:"0.5rem"}}>{currentQ.emoji}</div>
              <h2 style={{fontSize:"1.35rem",fontWeight:800,color:"#c0267a",letterSpacing:"-0.02em",marginBottom:"4px"}}>{currentQ.question}</h2>
              <p style={{fontSize:"0.85rem",color:"#d08aaa",margin:0}}>{currentQ.sub}</p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginBottom:"1.5rem"}}>
              {currentQ.options.map(opt => (
                <button key={opt.value} onClick={() => setSelected(opt.value)} style={{
                  background: selected===opt.value ? "linear-gradient(135deg,rgba(255,133,179,0.22),rgba(212,107,255,0.15))" : "rgba(255,255,255,0.75)",
                  border: selected===opt.value ? "2px solid #ff85b3" : "2px solid rgba(255,170,200,0.35)",
                  borderRadius:"20px", padding:"18px 10px",
                  color: selected===opt.value ? "#b5206e" : "#b06080",
                  cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:"8px",
                  transition:"all 0.2s ease",
                  transform: selected===opt.value ? "scale(1.04)" : "scale(1)",
                  boxShadow: selected===opt.value ? "0 6px 20px rgba(255,100,160,0.25)" : "0 2px 8px rgba(255,150,190,0.12)",
                }}>
                  <span style={{fontSize:"30px"}}>{opt.icon}</span>
                  <span style={{fontSize:"13px",fontWeight:700,lineHeight:1.35,textAlign:"center"}}>{opt.label}</span>
                </button>
              ))}
            </div>
            <div style={{display:"flex",gap:"10px"}}>
              {step > 1 && (
                <button
                  onClick={() => { setStep(step - 1); setSelected(answers[QUESTIONS[step - 2].id] ?? null); }}
                  style={{flex:1,background:"rgba(255,255,255,0.7)",border:"2px solid rgba(255,170,200,0.4)",borderRadius:"99px",padding:"13px",color:"#d08aaa",cursor:"pointer",fontSize:"14px",fontWeight:700}}
                >← 뒤로</button>
              )}
              <button
                onClick={handleNext}
                disabled={!selected}
                style={{
                  flex:2,
                  background: selected ? "linear-gradient(135deg,#ff85b3,#d46bff)" : "rgba(240,200,220,0.5)",
                  border:"none", borderRadius:"99px", padding:"13px",
                  color: selected ? "#fff" : "#d0a0b8",
                  cursor: selected ? "pointer" : "not-allowed",
                  fontSize:"14px", fontWeight:800,
                  boxShadow: selected ? "0 6px 20px rgba(255,100,160,0.3)" : "none",
                  transition:"all 0.2s ease",
                }}
              >
                {step === QUESTIONS.length ? "노래 찾아줘! 🎵" : "다음 질문 →"}
              </button>
            </div>
          </div>
        )}

        {/* RESULT */}
        {step === 5 && result && (
          <div style={{animation:"fadeUp 0.6s ease"}}>
            <div style={{textAlign:"center",marginBottom:"1.5rem"}}>
              <p style={{fontSize:"0.95rem",color:"#d0307a",fontWeight:700,lineHeight:1.6}}>{result.headline}</p>
            </div>
            <SongCard song={result.main} isMain={true} />
            {result.alt && <SongCard song={result.alt} isMain={false} />}
            <button
              onClick={reset}
              style={{width:"100%",background:"linear-gradient(135deg,#ff85b3,#d46bff)",border:"none",borderRadius:"99px",padding:"14px",color:"#fff",cursor:"pointer",fontSize:"15px",fontWeight:800,boxShadow:"0 6px 20px rgba(255,100,160,0.3)"}}
            >
              🔄 다시 해볼게!
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideIn { from { opacity:0; transform:translateX(24px); } to { opacity:1; transform:translateX(0); } }
        @keyframes bounce { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
        @keyframes floatDown { from { transform:translateY(-40px); opacity:0.18; } to { transform:translateY(110vh); opacity:0.05; } }
      `}</style>
    </div>
  );
}
