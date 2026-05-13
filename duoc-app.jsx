
import { useState, useEffect, useRef } from "react";
const COLORS = {
  navy: "#0B1F3A",
  navyMid: "#12306B",
  navyLight: "#1A4BA0",
  accent: "#F5C518",
  accentDark: "#C8A010",
  white: "#FFFFFF",
  offWhite: "#F6F8FB",
  surface: "#EEF2F8",
  border: "#D4DCE8",
  textPrimary: "#0B1F3A",
  textSecondary: "#5A6E88",
  textMuted: "#8FA0B4",
  success: "#1D7A4F",
  successBg: "#E4F5ED",
  warning: "#B05C00",
  warningBg: "#FEF3E2",
  danger: "#C0392B",
  dangerBg: "#FDECEB",
  info: "#1A4BA0",
  infoBg: "#E6EEF9",
};

const NAV_ITEMS = [
  { id: "login", label: "Inicio", icon: "🔐" },
  { id: "dashboard", label: "Inicio", icon: "🏠" },
  { id: "vivo", label: "Servicios", icon: "⚙️" },
  { id: "ava", label: "Académico", icon: "📚" },
  { id: "chat", label: "Chat", icon: "💬" },
];

// ─── Utility Components ─────────────────────────────────────────────

function Badge({ color = "info", children }) {
  const map = {
    info: { bg: COLORS.infoBg, text: COLORS.info },
    success: { bg: COLORS.successBg, text: COLORS.success },
    warning: { bg: COLORS.warningBg, text: COLORS.warning },
    danger: { bg: COLORS.dangerBg, text: COLORS.danger },
    accent: { bg: "#FEF9E7", text: COLORS.accentDark },
    navy: { bg: COLORS.navyMid, text: COLORS.white },
  };
  const c = map[color] || map.info;
  return (
    <span style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 0.3,
      background: c.bg,
      color: c.text,
    }}>{children}</span>
  );
}

function Card({ children, style = {}, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: COLORS.white,
      border: `1px solid ${COLORS.border}`,
      borderRadius: 14,
      padding: "16px 18px",
      transition: "box-shadow 0.15s",
      cursor: onClick ? "pointer" : "default",
      ...style,
    }}>{children}</div>
  );
}

function Avatar({ initials, size = 38, color = COLORS.navyLight }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: color, color: COLORS.white,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.36, fontWeight: 700, flexShrink: 0,
      fontFamily: "'DM Mono', monospace",
    }}>{initials}</div>
  );
}

function ProgressBar({ value, max = 100, color = COLORS.navyLight }) {
  return (
    <div style={{ background: COLORS.surface, borderRadius: 6, height: 7, overflow: "hidden" }}>
      <div style={{ width: `${(value / max) * 100}%`, background: color, height: "100%", borderRadius: 6, transition: "width 0.6s ease" }} />
    </div>
  );
}

// ─── LOGIN SCREEN ────────────────────────────────────────────────────

function LoginScreen({ onLogin }) {
  const [step, setStep] = useState("home"); // home | scanning | done
  const [rut, setRut] = useState("");

  function startScan() {
    setStep("scanning");
    setTimeout(() => setStep("done"), 2200);
    setTimeout(() => onLogin(), 3000);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(145deg, ${COLORS.navy} 0%, ${COLORS.navyMid} 55%, ${COLORS.navyLight} 100%)`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24, fontFamily: "'Sora', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* Logo */}
      <div style={{ marginBottom: 36, textAlign: "center" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 12,
          background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 16, padding: "12px 24px", marginBottom: 16,
        }}>
          <div style={{ width: 40, height: 40, background: COLORS.accent, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900, color: COLORS.navy }}>D</div>
          <div>
            <div style={{ color: COLORS.white, fontWeight: 700, fontSize: 20, letterSpacing: -0.5 }}>Duoc UC</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase" }}>Portal Unificado</div>
          </div>
        </div>
        <h1 style={{ color: COLORS.white, fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: -0.8 }}>Bienvenido/a</h1>
        <p style={{ color: "rgba(255,255,255,0.55)", margin: "6px 0 0", fontSize: 14 }}>Tu plataforma académica integrada</p>
      </div>

      {/* Login Card */}
      <div style={{
        width: "100%", maxWidth: 400,
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 22, padding: 32,
      }}>
        {/* Windows Hello Primary CTA */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Acceso Recomendado</div>
            <div style={{ color: COLORS.accent, fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Windows Hello</div>
          </div>

          {/* Face scan visual */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <div style={{ position: "relative", width: 100, height: 100 }}>
              <div style={{
                width: 100, height: 100, borderRadius: "50%",
                border: `3px solid ${step === "scanning" ? COLORS.accent : "rgba(255,255,255,0.2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "border-color 0.3s",
                animation: step === "scanning" ? "none" : "none",
              }}>
                <div style={{ fontSize: 44 }}>
                  {step === "done" ? "✅" : step === "scanning" ? "👁️" : "😊"}
                </div>
              </div>
              {step === "scanning" && (
                <div style={{
                  position: "absolute", inset: -4,
                  borderRadius: "50%",
                  border: `2px solid ${COLORS.accent}`,
                  animation: "spin 1s linear infinite",
                  borderTopColor: "transparent",
                }} />
              )}
            </div>
          </div>

          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

          <button onClick={startScan} disabled={step === "scanning"} style={{
            width: "100%", padding: "14px 20px",
            background: step === "done" ? COLORS.success : COLORS.accent,
            color: step === "done" ? COLORS.white : COLORS.navy,
            border: "none", borderRadius: 12,
            fontFamily: "'Sora', sans-serif",
            fontWeight: 700, fontSize: 15, cursor: "pointer",
            transition: "all 0.2s",
            letterSpacing: -0.3,
          }}>
            {step === "done" ? "✓ Identidad verificada" : step === "scanning" ? "Escaneando..." : "🪟 Ingresar con Windows Hello"}
          </button>
          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.4)", fontSize: 11, margin: "8px 0 0" }}>Reconocimiento facial / huella digital</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>o continúa con</span>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
        </div>

        {/* RUT login */}
        <div style={{ marginBottom: 12 }}>
          <input
            value={rut} onChange={e => setRut(e.target.value)}
            placeholder="RUT (ej: 12.345.678-9)"
            style={{
              width: "100%", padding: "12px 16px", borderRadius: 10,
              background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
              color: COLORS.white, fontSize: 14, fontFamily: "'Sora', sans-serif",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>
        <button onClick={onLogin} style={{
          width: "100%", padding: "12px 20px",
          background: "rgba(255,255,255,0.1)", color: COLORS.white,
          border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10,
          fontFamily: "'Sora', sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer",
        }}>
          Ingresar con RUT
        </button>

        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.25)", fontSize: 11, margin: "16px 0 0" }}>
          ¿Problemas de acceso? Contacta soporte@duoc.cl
        </p>
      </div>
    </div>
  );
}

// ─── SIDEBAR / BOTTOM NAV ──────────────────────────────────────────

function BottomNav({ active, onChange }) {
  const items = [
    { id: "dashboard", icon: "🏠", label: "Inicio" },
    { id: "vivo", icon: "⚙️", label: "Servicios" },
    { id: "ava", icon: "📚", label: "Académico" },
    { id: "chat", icon: "💬", label: "Chat" },
  ];
  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
      background: COLORS.white, borderTop: `1px solid ${COLORS.border}`,
      display: "flex", padding: "8px 0 12px",
    }}>
      {items.map(item => (
        <button key={item.id} onClick={() => onChange(item.id)} style={{
          flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
          background: "none", border: "none", cursor: "pointer", padding: "4px 0",
        }}>
          <div style={{
            fontSize: 22,
            filter: active === item.id ? "none" : "grayscale(1) opacity(0.45)",
            transition: "filter 0.15s",
          }}>{item.icon}</div>
          <span style={{
            fontSize: 10, fontFamily: "'Sora', sans-serif", fontWeight: 600,
            color: active === item.id ? COLORS.navyLight : COLORS.textMuted,
            letterSpacing: 0.3,
          }}>{item.label}</span>
          {active === item.id && <div style={{ width: 20, height: 2, background: COLORS.navyLight, borderRadius: 2 }} />}
        </button>
      ))}
    </nav>
  );
}

function TopBar({ screen, onChat }) {
  const titles = { dashboard: "Mi Duoc", vivo: "Servicios Duoc", ava: "Académico AVA", chat: "Chat Global" };
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: COLORS.white, borderBottom: `1px solid ${COLORS.border}`,
      display: "flex", alignItems: "center", padding: "12px 16px", gap: 12,
    }}>
      <div style={{ width: 32, height: 32, background: COLORS.accent, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: COLORS.navy }}>D</div>
      <h1 style={{ flex: 1, margin: 0, fontSize: 17, fontWeight: 700, color: COLORS.navy, fontFamily: "'Sora', sans-serif", letterSpacing: -0.4 }}>{titles[screen]}</h1>
      <Avatar initials="MA" size={32} />
    </header>
  );
}

// ─── DASHBOARD ─────────────────────────────────────────────────────

const notifications = [
  { id: 1, type: "danger", icon: "⚠️", title: "Entrega pendiente mañana", desc: "Diseño UX — Caso de Uso v2 · AVA", time: "hace 1h", badge: "Urgente" },
  { id: 2, type: "warning", icon: "📋", title: "Asistencia al límite", desc: "Desarrollo Web — 73% de asistencia", time: "hoy", badge: "Atención" },
  { id: 3, type: "info", icon: "💬", title: "Respuesta en Chat Global", desc: "Prof. Rivera respondió tu duda", time: "hace 3h", badge: "Nuevo" },
  { id: 4, type: "success", icon: "✅", title: "Nota publicada", desc: "Evaluación Parcial 2 — Nota: 6.1", time: "ayer", badge: "AVA" },
];

const pendingTasks = [
  { id: 1, subject: "Diseño UX", task: "Caso de Uso v2 — Entrega", due: "Mañana 23:59", priority: "high", source: "AVA" },
  { id: 2, subject: "Desarrollo Web", task: "Taller práctico #4", due: "Viernes 18:00", priority: "mid", source: "AVA" },
  { id: 3, subject: "Gestión de Proyectos", task: "Quiz online Módulo 3", due: "Sábado 20:00", priority: "low", source: "AVA" },
  { id: 4, subject: "Taller Integrado", task: "Asistir — Sede Santiago Centro", due: "Jueves 19:00", priority: "mid", source: "Vivo Duoc" },
];

function Dashboard({ onNavigate }) {
  return (
    <div style={{ padding: "16px 16px 90px", fontFamily: "'Sora', sans-serif" }}>
      {/* Welcome strip */}
      <div style={{
        background: `linear-gradient(120deg, ${COLORS.navy} 0%, ${COLORS.navyLight} 100%)`,
        borderRadius: 16, padding: "18px 20px", marginBottom: 20,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div>
          <p style={{ color: "rgba(255,255,255,0.55)", margin: 0, fontSize: 12, letterSpacing: 0.5 }}>Buenos días</p>
          <h2 style={{ color: COLORS.white, margin: "2px 0 4px", fontSize: 20, fontWeight: 700, letterSpacing: -0.5 }}>María Alejandra 👋</h2>
          <p style={{ color: "rgba(255,255,255,0.5)", margin: 0, fontSize: 12 }}>Vespertino · Sede Santiago Centro</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: COLORS.accent, fontWeight: 700, fontSize: 22, fontFamily: "'DM Mono', monospace" }}>3°</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>semestre</div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 20 }}>
        {[
          { label: "Asignaturas", value: "4", icon: "📖" },
          { label: "Pendientes", value: "3", icon: "📌" },
          { label: "Promedio", value: "5.8", icon: "⭐" },
        ].map(s => (
          <div key={s.label} style={{
            background: COLORS.white, border: `1px solid ${COLORS.border}`,
            borderRadius: 12, padding: "12px 10px", textAlign: "center",
          }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 20, color: COLORS.navy, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Notifications */}
      <section style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: COLORS.navy, letterSpacing: -0.3 }}>🔔 Notificaciones</h3>
          <span style={{ fontSize: 11, color: COLORS.textMuted }}>Ver todas</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {notifications.map(n => (
            <Card key={n.id} style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 20, flexShrink: 0, marginTop: 1 }}>{n.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy }}>{n.title}</span>
                    <Badge color={n.type}>{n.badge}</Badge>
                  </div>
                  <p style={{ margin: 0, fontSize: 11, color: COLORS.textSecondary }}>{n.desc}</p>
                  <p style={{ margin: "3px 0 0", fontSize: 10, color: COLORS.textMuted }}>{n.time}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Pending tasks */}
      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: COLORS.navy, letterSpacing: -0.3 }}>📌 Tareas Pendientes</h3>
          <span style={{ fontSize: 11, color: COLORS.textMuted }}>AVA + Vivo Duoc</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {pendingTasks.map(t => (
            <Card key={t.id} style={{ padding: "12px 14px", borderLeft: `3px solid ${t.priority === "high" ? COLORS.danger : t.priority === "mid" ? COLORS.warning : COLORS.success}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 600, marginBottom: 2 }}>{t.subject} · <span style={{ color: COLORS.navyLight }}>{t.source}</span></div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy }}>{t.task}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 8 }}>
                  <div style={{ fontSize: 10, color: t.priority === "high" ? COLORS.danger : COLORS.textMuted, fontWeight: 700 }}>⏰ {t.due}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Chat CTA */}
      <button onClick={() => onNavigate("chat")} style={{
        width: "100%", marginTop: 20,
        background: `linear-gradient(90deg, ${COLORS.navy}, ${COLORS.navyLight})`,
        color: COLORS.white, border: "none", borderRadius: 14,
        padding: "14px 20px", fontFamily: "'Sora', sans-serif",
        fontWeight: 700, fontSize: 14, cursor: "pointer", letterSpacing: -0.3,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      }}>
        <span style={{ fontSize: 18 }}>💬</span> Abrir Chat Global con Profesores
      </button>
    </div>
  );
}

// ─── VIVO DUOC SCREEN ─────────────────────────────────────────────

const vivoModules = [
  { icon: "🎓", title: "Mis Cursos", desc: "Accede a tus inscripciones activas", color: COLORS.navyLight },
  { icon: "📅", title: "Calendario Académico", desc: "Fechas importantes del semestre", color: "#1A6E6E" },
  { icon: "🏫", title: "Talleres", desc: "Inscripción y asistencia a talleres", color: "#4A2D8A" },
  { icon: "🏅", title: "Beneficios JUNAEB", desc: "Gestión de becas estudiantiles", color: "#0F6E56" },
  { icon: "📊", title: "Asistencia", desc: "Revisa tu porcentaje de asistencia", color: "#93380A" },
  { icon: "📋", title: "Certificados", desc: "Solicita certificados de estudio", color: "#185FA5" },
  { icon: "🏃", title: "Vida Estudiantil", desc: "Actividades y deportes Duoc", color: "#7D1C6D" },
  { icon: "📞", title: "Soporte TI", desc: "Asistencia técnica y accesos", color: "#555" },
];

function VivoScreen() {
  return (
    <div style={{ padding: "16px 16px 90px", fontFamily: "'Sora', sans-serif" }}>
      <div style={{
        background: `linear-gradient(120deg, #0F3460, #16213E)`,
        borderRadius: 16, padding: "16px 20px", marginBottom: 20,
      }}>
        <p style={{ color: "rgba(255,255,255,0.5)", margin: 0, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>Portal de Servicios</p>
        <h2 style={{ color: COLORS.white, margin: "4px 0 0", fontSize: 18, fontWeight: 700 }}>Vivo Duoc</h2>
        <p style={{ color: "rgba(255,255,255,0.45)", margin: "4px 0 0", fontSize: 11 }}>Interfaz simplificada · Finanzas y Mi Sede gestionados centralmente</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {vivoModules.map((m) => (
          <Card key={m.title} style={{ padding: "16px 14px", cursor: "pointer" }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10, marginBottom: 10,
              background: m.color + "18",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20,
            }}>{m.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy, marginBottom: 3 }}>{m.title}</div>
            <div style={{ fontSize: 11, color: COLORS.textSecondary, lineHeight: 1.4 }}>{m.desc}</div>
          </Card>
        ))}
      </div>

      <div style={{
        marginTop: 16, padding: "12px 14px",
        background: COLORS.surface, borderRadius: 12,
        border: `1px dashed ${COLORS.border}`,
        display: "flex", gap: 10, alignItems: "center",
      }}>
        <span style={{ fontSize: 18 }}>ℹ️</span>
        <p style={{ margin: 0, fontSize: 11, color: COLORS.textSecondary, lineHeight: 1.5 }}>
          <strong>Finanzas</strong> y <strong>Mi Sede</strong> están disponibles en el portal institucional con tu cuenta Duoc UC.
        </p>
      </div>
    </div>
  );
}

// ─── AVA SCREEN ─────────────────────────────────────────────────────

const courses = [
  { name: "Diseño UX/UI", code: "DIS3401", progress: 68, grade: 5.9, attendance: 85, color: "#4A2D8A" },
  { name: "Desarrollo Web", code: "INF2305", progress: 55, grade: 4.8, attendance: 73, color: "#0F6E56" },
  { name: "Gestión de Proyectos", code: "ADM2201", progress: 80, grade: 6.2, attendance: 90, color: "#185FA5" },
  { name: "Taller Integrado", code: "TAL3101", progress: 42, grade: 5.5, attendance: 88, color: "#93380A" },
];

const solicitudes = [
  { id: "SOL-2024-0341", type: "Certificado de alumno regular", status: "approved", date: "02/05/2025" },
  { id: "SOL-2024-0289", type: "Convalidación asignatura electiva", status: "pending", date: "15/04/2025" },
  { id: "SOL-2024-0201", type: "Cambio de sección", status: "rejected", date: "10/03/2025" },
];

function AVAScreen({ onChat }) {
  const [tab, setTab] = useState("progreso");
  const tabs = [
    { id: "progreso", label: "Progreso Académico" },
    { id: "solicitudes", label: "Mis Solicitudes" },
  ];

  return (
    <div style={{ fontFamily: "'Sora', sans-serif" }}>
      {/* Tab bar */}
      <div style={{ display: "flex", background: COLORS.surface, borderBottom: `1px solid ${COLORS.border}`, padding: "0 16px" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: "12px 8px", background: "none", border: "none",
            borderBottom: tab === t.id ? `2px solid ${COLORS.navyLight}` : "2px solid transparent",
            color: tab === t.id ? COLORS.navyLight : COLORS.textMuted,
            fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 12,
            cursor: "pointer", transition: "all 0.15s",
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "16px 16px 90px" }}>
        {tab === "progreso" ? (
          <>
            <div style={{ marginBottom: 16 }}>
              {courses.map(c => (
                <Card key={c.code} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "'DM Mono', monospace" }}>{c.code}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: c.grade >= 5.5 ? COLORS.success : c.grade >= 4 ? COLORS.warning : COLORS.danger, fontFamily: "'DM Mono', monospace" }}>{c.grade}</div>
                      <div style={{ fontSize: 9, color: COLORS.textMuted }}>promedio</div>
                    </div>
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 10, color: COLORS.textMuted }}>Avance del curso</span>
                      <span style={{ fontSize: 10, color: COLORS.textSecondary, fontWeight: 700 }}>{c.progress}%</span>
                    </div>
                    <ProgressBar value={c.progress} color={c.color} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <span style={{ fontSize: 10, color: COLORS.textMuted }}>Asistencia: </span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: c.attendance >= 80 ? COLORS.success : COLORS.warning }}>{c.attendance}%</span>
                    </div>
                    <Badge color={c.attendance >= 80 ? "success" : "warning"}>{c.attendance >= 80 ? "Al día" : "¡Atención!"}</Badge>
                  </div>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
              {solicitudes.map(s => (
                <Card key={s.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: COLORS.textMuted }}>{s.id}</span>
                    <Badge color={s.status === "approved" ? "success" : s.status === "pending" ? "warning" : "danger"}>
                      {s.status === "approved" ? "Aprobada" : s.status === "pending" ? "En revisión" : "Rechazada"}
                    </Badge>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, marginBottom: 4 }}>{s.type}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted }}>Enviada el {s.date}</div>
                </Card>
              ))}
            </div>
            <button style={{
              width: "100%", padding: "13px 20px", background: COLORS.navyLight,
              color: COLORS.white, border: "none", borderRadius: 12,
              fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 13, cursor: "pointer",
            }}>
              + Nueva Solicitud
            </button>
          </>
        )}

        {/* Chat CTA */}
        <button onClick={onChat} style={{
          width: "100%", marginTop: 12,
          background: "none", border: `2px solid ${COLORS.navyLight}`,
          color: COLORS.navyLight, borderRadius: 12,
          padding: "13px 20px", fontFamily: "'Sora', sans-serif",
          fontWeight: 700, fontSize: 13, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          💬 Ir al Chat Global con Profesores
        </button>
      </div>
    </div>
  );
}

// ─── CHAT GLOBAL ─────────────────────────────────────────────────────

const chatHistory = [
  {
    id: 1, from: "student", time: "Lunes 18:42",
    text: "Hola, tengo una duda sobre el entregable de esta semana. ¿El prototipo de Figma debe incluir todas las pantallas o solo el flujo principal?",
    img: null,
  },
  {
    id: 2, from: "prof", name: "Prof. Rivera", time: "Lunes 19:05",
    text: "Hola María! Solo el flujo principal: login → dashboard → detalle. Con eso es suficiente para la evaluación.",
    img: null,
  },
  {
    id: 3, from: "system", time: "Lunes 19:06",
    text: "✅ Tu consulta fue respondida y se ha archivado del chat.",
  },
  {
    id: 4, from: "student", time: "Hoy 15:10",
    text: "Profe, no me funciona el acceso a Blackboard desde la app. Adjunto captura.",
    img: "📸",
  },
  {
    id: 5, from: "student", time: "Hoy 15:10",
    text: "¿A qué correo reporto esto?",
    img: null,
  },
];

function ChatScreen() {
  const [messages, setMessages] = useState(chatHistory);
  const [input, setInput] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);
  const endRef = useRef(null);

  function send() {
    if (!input.trim()) return;
    setMessages(m => [...m, { id: Date.now(), from: "student", time: "Ahora", text: input }]);
    setInput("");
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  function addAttachment(type) {
    const labels = { photo: "📷 [Foto adjunta]", screenshot: "🖥️ [Captura de pantalla adjunta]" };
    setMessages(m => [...m, { id: Date.now(), from: "student", time: "Ahora", text: labels[type], img: null }]);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 57px - 64px)", fontFamily: "'Sora', sans-serif" }}>
      {/* Info banner */}
      <div style={{
        background: COLORS.infoBg, borderBottom: `1px solid ${COLORS.border}`,
        padding: "10px 16px", display: "flex", alignItems: "flex-start", gap: 8,
      }}>
        <span style={{ fontSize: 16, flexShrink: 0 }}>ℹ️</span>
        <div>
          <p style={{ margin: 0, fontSize: 11, color: COLORS.info, fontWeight: 600 }}>Chat Global con Profesores</p>
          <p style={{ margin: "2px 0 0", fontSize: 10, color: COLORS.textSecondary, lineHeight: 1.5 }}>
            Tus mensajes llegan a <strong>todos los profesores</strong> al instante y <strong>desaparecen una vez respondidos</strong>.
          </p>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map(msg => (
          <div key={msg.id}>
            {msg.from === "system" ? (
              <div style={{ textAlign: "center" }}>
                <span style={{ fontSize: 11, background: COLORS.successBg, color: COLORS.success, padding: "4px 12px", borderRadius: 20, fontWeight: 600 }}>{msg.text}</span>
              </div>
            ) : msg.from === "prof" ? (
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <Avatar initials="PR" size={30} color={COLORS.navyMid} />
                <div style={{ maxWidth: "75%" }}>
                  <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 3 }}>{msg.name} · {msg.time}</div>
                  <div style={{
                    background: COLORS.navy, color: COLORS.white,
                    borderRadius: "4px 14px 14px 14px", padding: "9px 13px",
                    fontSize: 13, lineHeight: 1.5,
                  }}>{msg.text}</div>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{ maxWidth: "78%" }}>
                  <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 3, textAlign: "right" }}>Tú · {msg.time}</div>
                  <div style={{
                    background: COLORS.navyLight, color: COLORS.white,
                    borderRadius: "14px 4px 14px 14px", padding: "9px 13px",
                    fontSize: 13, lineHeight: 1.5,
                  }}>
                    {msg.img && <div style={{ fontSize: 28, marginBottom: 4 }}>{msg.img}</div>}
                    {msg.text}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Attachment row */}
      <div style={{ padding: "6px 16px 0", display: "flex", gap: 8 }}>
        <button onClick={() => addAttachment("photo")} style={{
          display: "flex", alignItems: "center", gap: 4, background: COLORS.surface,
          border: `1px solid ${COLORS.border}`, borderRadius: 20,
          padding: "5px 12px", fontSize: 11, fontFamily: "'Sora', sans-serif", cursor: "pointer", color: COLORS.textSecondary,
        }}>📷 Foto</button>
        <button onClick={() => addAttachment("screenshot")} style={{
          display: "flex", alignItems: "center", gap: 4, background: COLORS.surface,
          border: `1px solid ${COLORS.border}`, borderRadius: 20,
          padding: "5px 12px", fontSize: 11, fontFamily: "'Sora', sans-serif", cursor: "pointer", color: COLORS.textSecondary,
        }}>🖥️ Captura</button>
        <div style={{ flex: 1 }} />
        <button onClick={() => setShowTooltip(v => !v)} style={{
          background: "none", border: "none", fontSize: 16, cursor: "pointer",
        }} title="¿Cómo funciona?">❓</button>
      </div>

      {showTooltip && (
        <div style={{ margin: "6px 16px 0", background: COLORS.warningBg, border: `1px solid #F5D495`, borderRadius: 10, padding: "10px 14px" }}>
          <p style={{ margin: 0, fontSize: 11, color: COLORS.warning, lineHeight: 1.6 }}>
            💡 <strong>¿Cómo funciona el Chat Global?</strong> Tus mensajes son visibles para todos los profesores de tu carrera en tiempo real. Una vez que tu duda es respondida, el hilo se archiva automáticamente para mantener el canal limpio.
          </p>
        </div>
      )}

      {/* Input */}
      <div style={{ padding: "10px 16px 14px", display: "flex", gap: 8, borderTop: `1px solid ${COLORS.border}`, background: COLORS.white }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Escribe tu consulta al profesor..."
          style={{
            flex: 1, padding: "10px 14px", borderRadius: 22,
            border: `1px solid ${COLORS.border}`, fontSize: 13,
            fontFamily: "'Sora', sans-serif", outline: "none",
            background: COLORS.offWhite,
          }}
        />
        <button onClick={send} style={{
          width: 40, height: 40, borderRadius: "50%", background: COLORS.navyLight,
          border: "none", color: COLORS.white, fontSize: 18, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>➤</button>
      </div>
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("login");
  const [loggedIn, setLoggedIn] = useState(false);

  function handleLogin() {
    setLoggedIn(true);
    setScreen("dashboard");
  }

  if (!loggedIn || screen === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div style={{ minHeight: "100vh", background: COLORS.offWhite, fontFamily: "'Sora', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <TopBar screen={screen} />
      <div style={{ paddingBottom: 0 }}>
        {screen === "dashboard" && <Dashboard onNavigate={setScreen} />}
        {screen === "vivo" && <VivoScreen />}
        {screen === "ava" && <AVAScreen onChat={() => setScreen("chat")} />}
        {screen === "chat" && <ChatScreen />}
      </div>
      <BottomNav active={screen} onChange={setScreen} />
    </div>
  );
}
