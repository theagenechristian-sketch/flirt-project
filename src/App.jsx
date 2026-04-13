import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import emailjs from "@emailjs/browser"

const EMAILJS_SERVICE = "service_y9p0v15"
const EMAILJS_TEMPLATE = "template_m2v4jvk"
const EMAILJS_KEY = "5WzrdNVopdu7ezx"

const scenes = [
  {
    id: 0, emoji: "👑",
    gradient: "linear-gradient(135deg, #fff0f5 0%, #ffe8f0 50%, #ffd6e8 100%)",
    accent: "#ff6b9d", accent2: "#ffb3ce",
    title: "Femme capable.",
    message: "C'est comme ça que je t'appelle dans ma tête.",
    sub: "Pas tout le monde qui mérite ce titre-là, juste sayin'.",
  },
  {
    id: 1, emoji: "🌙",
    gradient: "linear-gradient(135deg, #f0f0ff 0%, #e8e0ff 50%, #f5e8ff 100%)",
    accent: "#9b6dff", accent2: "#d4b3ff",
    title: "On s'est vus genre 3 minutes.",
    message: "Pis là t'es encore dans ma tête.",
    sub: "C'est weird mais c'est honnête.",
  },
  {
    id: 2, emoji: "🔥",
    gradient: "linear-gradient(135deg, #fff5e8 0%, #ffe8d0 50%, #ffd6b8 100%)",
    accent: "#ff8c42", accent2: "#ffb380",
    title: "J'suis pas du genre à forcer.",
    message: "Mais j'serais pas contre qu'on se parle plus.",
    sub: "La balle est dans ton camp, femme capable. 👀",
  },
  {
    id: 3, emoji: "💫",
    gradient: "linear-gradient(135deg, #e8fff5 0%, #d0ffe8 50%, #e8f5ff 100%)",
    accent: "#00c896", accent2: "#80e8c8",
    title: "On se connaît pas encore tant.",
    message: "Pis honnêtement c'est plate. Puis la majorité de nos convos sont des convos normaux t'vois ce que j'veux dire.",
    sub: "J'pense qu'on aurait des affaires à se dire. 🤷",
  },
  {
    id: 4, emoji: "✨",
    gradient: "linear-gradient (135deg, #a64d6b 0%, #d885e3 50%, #a6c2b0 100%, #ff72ec 100%)",
    accent: "#ff6b9d", accent2: "#00c896",
    title: "Bon, j'suis pas là pour faire du small talk brff.",
    message: "cest quand t'as pochaine game j'aimerais être là actually.",
    sub: "et j'aimerais qu'on discute IRL même si j'suis pas très bavard des fois azzz brf  👀",
  }
]

const responses = [
  { emoji: "😏", label: "Intéressant..." },
  { emoji: "🥰", label: "C'est cute ça" },
  { emoji: "👀", label: "On verra" },
  { emoji: "💀", label: "T'es sérieux là?" },
]

const endings = {
  "Intéressant...": { msg: "C'est tout ce que je voulais. 😏", emoji: "🔥" },
  "C'est cute ça": { msg: "Bon. J'assume. 🤷", emoji: "🥰" },
  "On verra": { msg: "J'attends. Prends ton temps femme capable.", emoji: "😌" },
  "T'es sérieux là?": { msg: "100%. Sinon j'aurais pas codé tout ça lol.", emoji: "💀" },
}

const FloatingOrb = ({ color, delay, size, x, y }) => (
  <motion.div
    style={{
      position: "absolute", width: size, height: size, borderRadius: "50%",
      background: `radial-gradient(circle, ${color}40, transparent)`,
      left: x, top: y, filter: "blur(50px)", pointerEvents: "none", zIndex: 0,
    }}
    animate={{ y: [0, -25, 0], scale: [1, 1.08, 1] }}
    transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
  />
)

export default function App() {
  const [step, setStep] = useState("intro")
  const [sceneIndex, setSceneIndex] = useState(0)
  const [selectedResponse, setSelectedResponse] = useState(null)
  const [sending, setSending] = useState(false)

  const scene = scenes[sceneIndex]

  const next = () => {
    if (sceneIndex < scenes.length - 1) setSceneIndex(sceneIndex + 1)
    else setStep("response")
  }

  const handleResponse = async (r) => {
    setSelectedResponse(r)
    setSending(true)
    try {
      await emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, {
        name: "Femme capable",
        response: `${r.emoji} ${r.label}`,
      }, EMAILJS_KEY)
    } catch (e) {
      console.log("Email error:", e)
    }
    setSending(false)
    setStep("end")
  }

  // ===== INTRO =====
  if (step === "intro") {
    return (
      <div style={{
        minHeight: "100vh", background: "linear-gradient(135deg, #fff0f5, #ffe8f0, #f5e8ff)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Nunito', sans-serif", padding: 24, position: "relative", overflow: "hidden",
      }}>
        <FloatingOrb color="#ff6b9d" delay={0} size={300} x="5%" y="10%" />
        <FloatingOrb color="#9b6dff" delay={2} size={250} x="60%" y="50%" />
        <motion.div
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          style={{
            background: "rgba(255,255,255,0.6)", backdropFilter: "blur(24px)",
            borderRadius: 36, padding: "52px 40px", maxWidth: 420, width: "100%",
            textAlign: "center", boxShadow: "0 16px 60px rgba(255,107,157,0.15)",
            border: "1.5px solid rgba(255,255,255,0.9)", position: "relative", zIndex: 1,
          }}
        >
          <motion.div animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ fontSize: "3.5rem", marginBottom: 20 }}>💌</motion.div>
          <h1 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "2rem", color: "#c24a7a", marginBottom: 12 }}>
            Aye, c'est pour toi.
          </h1>
          <p style={{ color: "#a06080", fontSize: "1rem", lineHeight: 1.75, marginBottom: 36 }}>
           jsp trop comment dire certaines affaires bheinn
            <br /><br />Alors j'ai codé ça for youuuu 🤷
          </p>
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => setStep("scenes")}
            style={{
              width: "100%", padding: "16px",
              background: "linear-gradient(135deg, #ff6b9d, #ff9de2)",
              border: "none", borderRadius: 20, fontFamily: "'Fredoka One', cursive",
              fontSize: "1.1rem", color: "white", cursor: "pointer",
              boxShadow: "0 6px 24px rgba(255,107,157,0.35)",
            }}>Ouvrir 🌸</motion.button>
        </motion.div>
      </div>
    )
  }

  // ===== SCÈNES =====
  if (step === "scenes") {
    return (
      <AnimatePresence mode="wait">
        <motion.div key={sceneIndex}
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.5 }}
          style={{
            minHeight: "100vh", background: scene.gradient,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Nunito', sans-serif", padding: 24, position: "relative", overflow: "hidden",
          }}>
          <FloatingOrb color={scene.accent} delay={0} size={320} x="0%" y="0%" />
          <FloatingOrb color={scene.accent2} delay={1.5} size={240} x="55%" y="55%" />
          <div style={{ position: "absolute", top: 28, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 10 }}>
            {scenes.map((_, i) => (
              <motion.div key={i}
                animate={{ width: i === sceneIndex ? 28 : 8, opacity: i === sceneIndex ? 1 : 0.35, background: i === sceneIndex ? scene.accent : "#ccc" }}
                style={{ height: 8, borderRadius: 99 }} transition={{ duration: 0.3 }} />
            ))}
          </div>
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6, type: "spring" }}
            style={{
              background: "rgba(255,255,255,0.58)", backdropFilter: "blur(22px)",
              borderRadius: 36, padding: "56px 40px 48px", maxWidth: 440, width: "100%",
              textAlign: "center", boxShadow: `0 16px 60px ${scene.accent}22`,
              border: "1.5px solid rgba(255,255,255,0.92)", position: "relative", zIndex: 5,
            }}>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2.5, repeat: Infinity }}
              style={{ fontSize: "3.5rem", marginBottom: 20 }}>{scene.emoji}</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "2rem", color: "#4a2a3a", marginBottom: 16 }}>
              {scene.title}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              style={{ fontSize: "1.1rem", color: "#6a4a5a", fontWeight: 700, lineHeight: 1.7, marginBottom: 10 }}>
              {scene.message}
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}
              style={{ fontSize: "0.98rem", color: "#9a7a88", fontStyle: "italic", lineHeight: 1.6, marginBottom: 40 }}>
              {scene.sub}
            </motion.p>
            <motion.button initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} onClick={next}
              style={{
                padding: "15px 44px", background: `linear-gradient(135deg, ${scene.accent}, ${scene.accent2})`,
                border: "none", borderRadius: 50, fontFamily: "'Fredoka One', cursive",
                fontSize: "1rem", color: "white", cursor: "pointer",
                boxShadow: `0 6px 24px ${scene.accent}44`,
              }}>
              {sceneIndex < scenes.length - 1 ? "Suite →" : "Bon... t'as quelque chose à dire? 👀"}
            </motion.button>
            <p style={{ marginTop: 18, fontSize: "0.75rem", color: "#c0a0b0" }}>{sceneIndex + 1} / {scenes.length}</p>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    )
  }

  // ===== RÉPONSE =====
  if (step === "response") {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        style={{
          minHeight: "100vh", background: "linear-gradient(135deg, #f5f0ff, #ffe8f5, #fff0e8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Nunito', sans-serif", padding: 24, position: "relative", overflow: "hidden",
        }}>
        <FloatingOrb color="#9b6dff" delay={0} size={280} x="10%" y="5%" />
        <FloatingOrb color="#ff6b9d" delay={1.5} size={220} x="60%" y="55%" />
        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", duration: 0.7 }}
          style={{
            background: "rgba(255,255,255,0.6)", backdropFilter: "blur(22px)",
            borderRadius: 36, padding: "52px 36px", maxWidth: 440, width: "100%",
            textAlign: "center", boxShadow: "0 16px 60px rgba(155,109,255,0.15)",
            border: "1.5px solid rgba(255,255,255,0.92)", position: "relative", zIndex: 1,
          }}>
          <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: "3rem", marginBottom: 16 }}>🎤</motion.div>
          <h2 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.8rem", color: "#5a3a6a", marginBottom: 8 }}>
            Ok là c'est ton tour.
          </h2>
          <p style={{ color: "#9a7aaa", fontSize: "0.95rem", marginBottom: 32, lineHeight: 1.6 }}>
            T'as lu tout ça. T'as forcément quelque chose à dire. j'espere👀
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {responses.map((r, i) => (
              <motion.button key={i}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                whileHover={{ scale: sending ? 1 : 1.05, y: sending ? 0 : -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => !sending && handleResponse(r)}
                style={{
                  padding: "18px 12px", background: "rgba(255,255,255,0.7)",
                  border: "1.5px solid rgba(200,150,200,0.3)", borderRadius: 20,
                  cursor: sending ? "wait" : "pointer",
                  fontFamily: "'Nunito', sans-serif", fontSize: "0.95rem",
                  fontWeight: 700, color: "#6a4a7a",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                  opacity: sending ? 0.6 : 1,
                }}>
                <span style={{ fontSize: "1.8rem" }}>{r.emoji}</span>
                {r.label}
              </motion.button>
            ))}
          </div>
          {sending && <p style={{ marginTop: 16, color: "#b09ab8", fontSize: "0.85rem" }}>Envoi en cours... ✉️</p>}
        </motion.div>
      </motion.div>
    )
  }

  // ===== FIN =====
  if (step === "end") {
    const ending = endings[selectedResponse?.label] || { msg: "Merci d'avoir lu.", emoji: "✨" }
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        style={{
          minHeight: "100vh", background: "linear-gradient(135deg, #fff0f5, #f5f0ff, #f0fff5)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Nunito', sans-serif", padding: 24, position: "relative", overflow: "hidden",
        }}>
        <FloatingOrb color="#ff6b9d" delay={0} size={300} x="5%" y="5%" />
        <FloatingOrb color="#00c896" delay={1} size={200} x="65%" y="50%" />
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          style={{
            background: "rgba(255,255,255,0.62)", backdropFilter: "blur(22px)",
            borderRadius: 36, padding: "56px 40px", maxWidth: 420, width: "100%",
            textAlign: "center", boxShadow: "0 16px 60px rgba(255,107,157,0.15)",
            border: "1.5px solid rgba(255,255,255,0.92)", position: "relative", zIndex: 1,
          }}>
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
            style={{ fontSize: "3.5rem", marginBottom: 20 }}>{ending.emoji}</motion.div>
          <h2 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.9rem", color: "#4a2a5a", marginBottom: 12 }}>
            {selectedResponse?.emoji} {selectedResponse?.label}
          </h2>
          <p style={{ fontSize: "1.05rem", color: "#7a5a8a", lineHeight: 1.75, marginBottom: 36, fontStyle: "italic" }}>
            {ending.msg}
          </p>
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => { setStep("intro"); setSceneIndex(0); setSelectedResponse(null) }}
            style={{
              padding: "13px 32px", background: "transparent",
              border: "1.5px solid #e0a0c0", borderRadius: 50,
              fontFamily: "'Nunito', sans-serif", fontSize: "0.9rem", color: "#c07090", cursor: "pointer",
            }}>↩ Recommencer</motion.button>
        </motion.div>
      </motion.div>
    )
  }
}