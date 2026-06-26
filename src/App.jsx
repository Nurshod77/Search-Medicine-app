import { useState, useEffect, useRef, useCallback, useMemo } from "react";

/* ── DATA ────────────────────────────────────────────────── */
const INIT_MEDICINES = [
  {
    id: 1,
    name: "Trimol",
    brand: "Pharmly",
    price: 9000,
    distance: "1.2 km",
    location: "Burj Khalifa binosi yonida",
    rating: 4.8,
    reviews: 124,
    img: "💊",
    category: "Og'riq qoldiruvchi",
    discount: 0,
    stock: true,
    desc: "Bosh og'riq va harorat uchun samarali vosita.",
    ingredients: "Paracetamol 500mg",
    sideEffects: "Ko'ngil aynishi, allergiya",
    prescription: false,
    views: 342,
    liked: false,
  },
  {
    id: 2,
    name: "Paracetamol 500mg",
    brand: "UzPharm",
    price: 4500,
    distance: "0.8 km",
    location: "Chilonzor metro yonida",
    rating: 4.5,
    reviews: 89,
    img: "🔵",
    category: "Isitma tushiruvchi",
    discount: 20,
    stock: true,
    desc: "Harorat tushiruvchi, og'riq qoldiruvchi.",
    ingredients: "Paracetamol 500mg",
    sideEffects: "Jigar muammolari (ortiqcha iste'mol)",
    prescription: false,
    views: 890,
    liked: false,
  },
  {
    id: 3,
    name: "Ibuprofen 400mg",
    brand: "MedPlus",
    price: 7200,
    distance: "2.1 km",
    location: "Yunusobod savdo markazi",
    rating: 4.7,
    reviews: 203,
    img: "🟡",
    category: "Yallig'lanishga qarshi",
    discount: 15,
    stock: true,
    desc: "Yallig'lanish va og'riqni kamaytiradi.",
    ingredients: "Ibuprofen 400mg",
    sideEffects: "Oshqozon muammolari",
    prescription: false,
    views: 567,
    liked: false,
  },
  {
    id: 4,
    name: "Amoxicillin 500mg",
    brand: "SanitasPharm",
    price: 18500,
    distance: "1.5 km",
    location: "Mirzo Ulug'bek ko'chasi",
    rating: 4.9,
    reviews: 67,
    img: "🟢",
    category: "Antibiotik",
    discount: 0,
    stock: true,
    desc: "Bakterial infeksiyalarga qarshi kuchli antibiotik.",
    ingredients: "Amoxicillin 500mg",
    sideEffects: "Disbakterioz, allergiya",
    prescription: true,
    views: 230,
    liked: false,
  },
  {
    id: 5,
    name: "Losartan 50mg",
    brand: "CardioLine",
    price: 22000,
    distance: "3.2 km",
    location: "Shayxontohur tumani",
    rating: 4.6,
    reviews: 156,
    img: "❤️",
    category: "Qon bosimi",
    discount: 10,
    stock: false,
    desc: "Qon bosimini normallashtiradi.",
    ingredients: "Losartan 50mg",
    sideEffects: "Bosh aylanishi, zaiflik",
    prescription: true,
    views: 189,
    liked: false,
  },
  {
    id: 6,
    name: "Metformin 850mg",
    brand: "DiaboCare",
    price: 12000,
    distance: "0.5 km",
    location: "Bektemir dorixonasi",
    rating: 4.8,
    reviews: 91,
    img: "🔷",
    category: "Diabet",
    discount: 25,
    stock: true,
    desc: "Qon shakari darajasini boshqaradi.",
    ingredients: "Metformin HCl 850mg",
    sideEffects: "Ko'ngil aynishi, ich ketishi",
    prescription: true,
    views: 445,
    liked: false,
  },
  {
    id: 7,
    name: "Vitamin C 1000mg",
    brand: "VitaPro",
    price: 8500,
    distance: "1.0 km",
    location: "Sergeli savdo markazi",
    rating: 4.4,
    reviews: 312,
    img: "🍊",
    category: "Vitaminlar",
    discount: 30,
    stock: true,
    desc: "Immunitetni mustahkamlaydi, antioksidant.",
    ingredients: "Askorbin kislota 1000mg",
    sideEffects: "Ortiqcha iste'molda oshqozon bezovtaligi",
    prescription: false,
    views: 1240,
    liked: false,
  },
  {
    id: 8,
    name: "Omeprazole 20mg",
    brand: "GastroHelp",
    price: 15000,
    distance: "2.5 km",
    location: "Hamza ko'chasi",
    rating: 4.7,
    reviews: 178,
    img: "🟣",
    category: "Oshqozon",
    discount: 0,
    stock: true,
    desc: "Oshqozon kislotasini kamaytiradi.",
    ingredients: "Omeprazole 20mg",
    sideEffects: "Bosh og'riq, ich qotishi",
    prescription: false,
    views: 678,
    liked: false,
  },
  {
    id: 9,
    name: "Vitamin D3 2000IU",
    brand: "SunVita",
    price: 11000,
    distance: "1.8 km",
    location: "O'g'il o'rik ko'chasi",
    rating: 4.6,
    reviews: 99,
    img: "☀️",
    category: "Vitaminlar",
    discount: 0,
    stock: true,
    desc: "Suyak va immunitet uchun zarur vitamin.",
    ingredients: "Xolekalsiferol 2000IU",
    sideEffects: "Ortiqcha iste'molda zaharlanish",
    prescription: false,
    views: 321,
    liked: false,
  },
  {
    id: 10,
    name: "Cetirizine 10mg",
    brand: "AllerStop",
    price: 6500,
    distance: "0.7 km",
    location: "Yunusobod-17",
    rating: 4.5,
    reviews: 145,
    img: "🌸",
    category: "Allergiya",
    discount: 0,
    stock: true,
    desc: "Allergik reaktsiyalarni bartaraf etadi.",
    ingredients: "Cetirizine HCl 10mg",
    sideEffects: "Uyquchanlik, og'iz quruqligi",
    prescription: false,
    views: 456,
    liked: false,
  },
  {
    id: 11,
    name: "Atorvastatin 20mg",
    brand: "CardioPharm",
    price: 28000,
    distance: "4.0 km",
    location: "Yashnobod tumani",
    rating: 4.8,
    reviews: 62,
    img: "💙",
    category: "Yurak",
    discount: 5,
    stock: true,
    desc: "Xolesterin darajasini pasaytiradi.",
    ingredients: "Atorvastatin calcium 20mg",
    sideEffects: "Mushak og'riqlari, jigar muammolari",
    prescription: true,
    views: 178,
    liked: false,
  },
  {
    id: 12,
    name: "Melatonin 5mg",
    brand: "SleepWell",
    price: 14000,
    distance: "1.3 km",
    location: "Mustaqillik ko'chasi",
    rating: 4.9,
    reviews: 234,
    img: "🌙",
    category: "Uyqu",
    discount: 0,
    stock: true,
    desc: "Uyqu sifatini yaxshilaydi.",
    ingredients: "Melatonin 5mg",
    sideEffects: "Uyquchanlik (kunduzi iste'mol qilinsa)",
    prescription: false,
    views: 890,
    liked: false,
  },
];

const CATEGORIES = [
  "Barchasi",
  "Og'riq qoldiruvchi",
  "Isitma tushiruvchi",
  "Antibiotik",
  "Vitaminlar",
  "Oshqozon",
  "Diabet",
  "Qon bosimi",
  "Allergiya",
  "Yurak",
  "Uyqu",
];

const BANNERS = [
  {
    id: 1,
    title: "Bugun -30% gacha!",
    sub: "Vitaminlar va immunitet uchun",
    emoji: "🍊",
    from: "#f97316",
    to: "#ef4444",
    cat: "Vitaminlar",
  },
  {
    id: 2,
    title: "Tez yetkazib beramiz",
    sub: "30 daqiqada eshigingizga",
    emoji: "🚀",
    from: "#1a56db",
    to: "#7c3aed",
    cat: null,
  },
  {
    id: 3,
    title: "Sog'liq loyihasi",
    sub: "Kun sayin vitaminingizni oling",
    emoji: "💚",
    from: "#0e9f6e",
    to: "#1a56db",
    cat: "Vitaminlar",
  },
];

const TIPS = [
  {
    id: 1,
    icon: "💧",
    title: "Kuniga 8 stakan suv",
    body: "Suv organizm uchun eng muhim element. Gidratatsiya immunitetni kuchaytiradi.",
  },
  {
    id: 2,
    icon: "🌞",
    title: "D vitamini qabul qiling",
    body: "O'zbekistonda yil davomida quyosh etarli, lekin qish oylarida D3 supplementi tavsiya etiladi.",
  },
  {
    id: 3,
    icon: "🥦",
    title: "Sabzavot va meva",
    body: "Har kuni 5 xil rang sabzavot/meva iste'mol qiling — turli vitaminlar va minerallar.",
  },
  {
    id: 4,
    icon: "😴",
    title: "7-9 soat uyqu",
    body: "Uyqu paytida organizmingiz qayta tiklanadi, immunitet mustahkamlanadi.",
  },
  {
    id: 5,
    icon: "🏃",
    title: "Jismoniy faollik",
    body: "Haftada 150 daqiqa o'rta intensivlikdagi jismoniy mashq sog'liq uchun minimal norma.",
  },
];

const PHARMACIES = [
  {
    id: 1,
    name: "MedExpress Asosiy",
    address: "Chilonzor, 19-mavze, 12-uy",
    phone: "+998 71 200 10 10",
    hours: "07:00 - 23:00",
    rating: 4.8,
    emergency: true,
  },
  {
    id: 2,
    name: "MedExpress Yunusobod",
    address: "Yunusobod, 10-kvartal",
    phone: "+998 71 200 20 20",
    hours: "08:00 - 22:00",
    rating: 4.6,
    emergency: false,
  },
  {
    id: 3,
    name: "MedExpress Sergeli",
    address: "Sergeli tumani, 7-kvartal",
    phone: "+998 71 200 30 30",
    hours: "09:00 - 21:00",
    rating: 4.5,
    emergency: false,
  },
];

const PROMOS = { FIRST10: 10, MEDEX20: 20, HEALTH15: 15 };
const EMOJIS = [
  "💊",
  "🔵",
  "🟡",
  "🟢",
  "❤️",
  "🔷",
  "🍊",
  "🟣",
  "☀️",
  "🌸",
  "💙",
  "🌙",
  "🧬",
  "🧪",
  "💉",
];

/* ── LOCAL STORAGE HELPERS ───────────────────────────────── */
function ls(key, def) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : def;
  } catch {
    return def;
  }
}
function lss(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

/* ── SHARED COMPONENTS ───────────────────────────────────── */
function Avatar({ user, size = 40 }) {
  const colors = [
    "#1a56db",
    "#0e9f6e",
    "#7c3aed",
    "#f97316",
    "#ef4444",
    "#0891b2",
  ];
  const color = colors[((user?.name || "").charCodeAt(0) || 0) % colors.length];
  const initials = (user?.name || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  if (user?.photo)
    return (
      <img
        src={user.photo}
        alt=""
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          objectFit: "cover",
          border: "2px solid #fff",
          flexShrink: 0,
        }}
      />
    );
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: 700,
        fontSize: size * 0.35,
        flexShrink: 0,
        border: "2px solid #fff",
      }}
    >
      {initials}
    </div>
  );
}

function Toast({ msg, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);
  const styles = {
    success: { bg: "#d1fae5", color: "#065f46", icon: "✓" },
    error: { bg: "#fef2f2", color: "#991b1b", icon: "✕" },
    info: { bg: "#eff6ff", color: "#1e40af", icon: "ℹ" },
  };
  const s = styles[type] || styles.info;
  return (
    <div
      style={{
        position: "fixed",
        top: 16,
        left: "50%",
        transform: "translateX(-50%)",
        background: s.bg,
        color: s.color,
        padding: "12px 20px",
        borderRadius: 14,
        fontWeight: 600,
        fontSize: 13,
        zIndex: 9999,
        display: "flex",
        gap: 8,
        alignItems: "center",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        maxWidth: 340,
      }}
      className="animate-slideUp"
    >
      <span style={{ fontWeight: 800 }}>{s.icon}</span>
      {msg}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.55)",
        zIndex: 1000,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-slideUp"
        style={{
          background: "#fff",
          borderRadius: "24px 24px 0 0",
          padding: 24,
          width: "100%",
          maxWidth: 430,
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            width: 44,
            height: 4,
            background: "#e2e8f0",
            borderRadius: 4,
            margin: "0 auto 20px",
          }}
        />
        {title && (
          <div
            style={{
              fontWeight: 700,
              fontSize: 18,
              color: "#0f172a",
              marginBottom: 16,
            }}
          >
            {title}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

function StarRow({ rating, reviews }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          style={{
            fontSize: 11,
            color: i < Math.floor(rating) ? "#f59e0b" : "#e2e8f0",
          }}
        >
          ★
        </span>
      ))}
      <span style={{ fontSize: 11, color: "#64748b", marginLeft: 2 }}>
        {rating} ({reviews})
      </span>
    </div>
  );
}

function Pill({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        whiteSpace: "nowrap",
        padding: "7px 16px",
        borderRadius: 20,
        border: `1.5px solid ${active ? "#1a56db" : "#e2e8f0"}`,
        background: active ? "#1a56db" : "#fff",
        color: active ? "#fff" : "#475569",
        fontWeight: active ? 600 : 400,
        fontSize: 12,
        cursor: "pointer",
        transition: "all 0.18s",
        flexShrink: 0,
      }}
    >
      {children}
    </button>
  );
}

function SkeletonCard() {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        padding: 16,
        display: "flex",
        gap: 14,
      }}
    >
      <div
        className="shimmer-bg"
        style={{ width: 60, height: 60, borderRadius: 14, flexShrink: 0 }}
      />
      <div
        style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}
      >
        <div
          className="shimmer-bg"
          style={{ height: 14, borderRadius: 6, width: "70%" }}
        />
        <div
          className="shimmer-bg"
          style={{ height: 11, borderRadius: 6, width: "50%" }}
        />
        <div
          className="shimmer-bg"
          style={{ height: 11, borderRadius: 6, width: "40%" }}
        />
      </div>
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <div
      onClick={() => onChange(!value)}
      style={{
        width: 44,
        height: 24,
        background: value ? "#1a56db" : "#e2e8f0",
        borderRadius: 12,
        position: "relative",
        transition: "background 0.2s",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 2,
          left: value ? 20 : 2,
          width: 20,
          height: 20,
          background: "#fff",
          borderRadius: "50%",
          transition: "left 0.2s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  );
}

/* ── SPLASH ──────────────────────────────────────────────── */
function SplashScreen({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(145deg,#0f172a 0%,#1e429f 60%,#0e9f6e 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
      }}
    >
      <div
        className="animate-bounce2"
        style={{ fontSize: 80, marginBottom: 24 }}
      >
        💊
      </div>
      <div
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 900,
          fontSize: 36,
          color: "#fff",
          letterSpacing: "-1px",
        }}
      >
        MedExpress
      </div>
      <div
        style={{
          color: "rgba(255,255,255,0.6)",
          fontSize: 14,
          marginTop: 8,
          textAlign: "center",
        }}
      >
        Tez · Ishonchli · Qulay
      </div>
      <div
        style={{
          marginTop: 48,
          width: 40,
          height: 4,
          background: "rgba(255,255,255,0.2)",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div className="shimmer-bg" style={{ height: "100%" }} />
      </div>
    </div>
  );
}

/* ── AUTH ────────────────────────────────────────────────── */
function AuthScreen({ mode, onLogin, onToggle }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    pass: "",
    photo: null,
  });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function handlePhoto(e) {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => setForm((f) => ({ ...f, photo: ev.target.result }));
    r.readAsDataURL(f);
  }

  async function submit() {
    setErr("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    if (mode === "login") {
      const users = ls("medUsers", []);
      const u = users.find(
        (u) => u.email === form.email && u.password === form.pass,
      );
      if (u) {
        onLogin(u);
      } else {
        setErr("Email yoki parol noto'g'ri");
      }
    } else {
      if (!form.name || !form.email || !form.pass) {
        setErr("Barcha majburiy maydonlarni to'ldiring");
        setLoading(false);
        return;
      }
      const users = ls("medUsers", []);
      if (users.find((u) => u.email === form.email)) {
        setErr("Bu email allaqachon ro'yxatdan o'tgan");
        setLoading(false);
        return;
      }
      const u = {
        id: Date.now(),
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.pass,
        photo: form.photo,
        cart: [],
        orders: [],
        wishlist: [],
        points: 0,
        joinDate: new Date().toLocaleDateString("uz-UZ"),
      };
      lss("medUsers", [...users, u]);
      onLogin(u);
    }
    setLoading(false);
  }

  const initials = (form.name || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const inp = {
    width: "100%",
    padding: "13px 16px",
    border: "1.5px solid #e2e8f0",
    borderRadius: 14,
    fontSize: 14,
    color: "#0f172a",
    background: "#fff",
    fontFamily: "Inter, sans-serif",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(145deg,#0f172a 0%,#1e429f 70%,#0e9f6e 100%)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ padding: "40px 24px 24px", textAlign: "center" }}>
        <div
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 900,
            fontSize: 28,
            color: "#fff",
          }}
        >
          💊 MedExpress
        </div>
        <div
          style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 4 }}
        >
          {mode === "login" ? "Hisobingizga kiring" : "Yangi hisob yarating"}
        </div>
      </div>
      <div
        style={{
          flex: 1,
          background: "#f8fafc",
          borderRadius: "28px 28px 0 0",
          padding: 24,
          overflowY: "auto",
        }}
        className="animate-fadeIn"
      >
        {mode === "signup" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 20,
            }}
          >
            <div
              onClick={() => fileRef.current.click()}
              style={{ cursor: "pointer", position: "relative" }}
            >
              {form.photo ? (
                <img
                  src={form.photo}
                  alt=""
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "3px solid #1a56db",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    background: "#ebf5ff",
                    border: "2.5px dashed #1a56db",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {form.name ? (
                    <span
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: "#1a56db",
                      }}
                    >
                      {initials}
                    </span>
                  ) : (
                    <>
                      <span style={{ fontSize: 22 }}>📷</span>
                      <span
                        style={{
                          fontSize: 9,
                          color: "#1a56db",
                          fontWeight: 600,
                        }}
                      >
                        RASM
                      </span>
                    </>
                  )}
                </div>
              )}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  background: "#1a56db",
                  borderRadius: "50%",
                  width: 22,
                  height: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  color: "#fff",
                }}
              >
                +
              </div>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              style={{ display: "none" }}
            />
            <div>
              <div style={{ fontWeight: 600, color: "#0f172a", fontSize: 14 }}>
                Profil rasmi
              </div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                Ixtiyoriy.
              </div>
            </div>
          </div>
        )}
        {err && (
          <div
            style={{
              background: "#fef2f2",
              color: "#991b1b",
              borderRadius: 12,
              padding: "10px 14px",
              marginBottom: 16,
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            ⚠️ {err}
          </div>
        )}
        {[
          ...(mode === "signup"
            ? [["Ism va familiya *", "name", "text", "Ali Valiyev"]]
            : []),
          ["Email *", "email", "email", "ali@example.com"],
          ...(mode === "signup"
            ? [["Telefon raqami", "phone", "tel", "+998 90 123 45 67"]]
            : []),
          ["Parol *", "pass", "password", "••••••••"],
        ].map(([label, key, type, ph]) => (
          <div key={key} style={{ marginBottom: 14 }}>
            <label
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#475569",
                display: "block",
                marginBottom: 5,
                textTransform: "uppercase",
                letterSpacing: "0.3px",
              }}
            >
              {label}
            </label>
            <input
              type={type}
              value={form[key]}
              onChange={set(key)}
              placeholder={ph}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              style={inp}
              onFocus={(e) => (e.target.style.borderColor = "#1a56db")}
              onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
            />
          </div>
        ))}
        <button
          onClick={submit}
          disabled={loading}
          style={{
            width: "100%",
            padding: 15,
            background: loading
              ? "#94a3b8"
              : "linear-gradient(135deg,#1a56db,#0e9f6e)",
            border: "none",
            borderRadius: 16,
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            cursor: loading ? "default" : "pointer",
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          {loading ? (
            <>
              <span
                className="animate-spin2"
                style={{
                  width: 18,
                  height: 18,
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderTop: "2px solid #fff",
                  borderRadius: "50%",
                  display: "inline-block",
                }}
              />{" "}
              Yuklanmoqda...
            </>
          ) : mode === "login" ? (
            "Kirish →"
          ) : (
            "Ro'yxatdan o'tish →"
          )}
        </button>
        <div
          style={{
            textAlign: "center",
            marginTop: 20,
            fontSize: 13,
            color: "#64748b",
          }}
        >
          {mode === "login" ? "Hisobingiz yo'qmi?" : "Hisobingiz bormi?"}{" "}
          <span
            onClick={onToggle}
            style={{ color: "#1a56db", fontWeight: 700, cursor: "pointer" }}
          >
            {mode === "login" ? "Ro'yxatdan o'ting" : "Kirish"}
          </span>
        </div>
        {mode === "login" && (
          <div
            style={{
              marginTop: 20,
              padding: 14,
              background: "#f0f9ff",
              borderRadius: 14,
              fontSize: 12,
              color: "#0369a1",
              textAlign: "center",
              lineHeight: 1.6,
            }}
          >
            <strong>Demo:</strong> Ro'yxatdan o'ting va kiring
            
          </div>
        )}
      </div>
    </div>
  );
}

/* ── MED DETAIL MODAL ────────────────────────────────────── */
function MedDetail({ med, cart, onAddCart, onWishlist, wishlist, onClose }) {
  const [delivType, setDelivType] = useState(null);
  const inWish = wishlist.includes(med.id);
  const inCart = cart.find((c) => c.id === med.id);
  const fp = med.discount
    ? Math.round(med.price * (1 - med.discount / 100))
    : med.price;

  function addToCart() {
    if (!delivType) return;
    onAddCart({
      ...med,
      deliveryType: delivType,
      deliveryFee: delivType === "delivery" ? 3000 : 1000,
      finalPrice: fp,
    });
    onClose();
  }

  const delivFee = delivType === "delivery" ? 3000 : 1000;

  return (
    <Modal onClose={onClose}>
      <div className="animate-fadeIn">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div
              style={{
                width: 64,
                height: 64,
                background: "#f0f9ff",
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 36,
              }}
            >
              {med.img}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 17, color: "#0f172a" }}>
                {med.name}
              </div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                {med.brand}
              </div>
              <StarRow rating={med.rating} reviews={med.reviews} />
            </div>
          </div>
          <button
            onClick={() => onWishlist(med.id)}
            style={{
              background: "none",
              border: "none",
              fontSize: 24,
              cursor: "pointer",
            }}
          >
            {inWish ? "❤️" : "🤍"}
          </button>
        </div>

        {med.prescription && (
          <div
            style={{
              background: "#fff7ed",
              border: "1px solid #fed7aa",
              borderRadius: 12,
              padding: "8px 12px",
              marginBottom: 12,
              fontSize: 12,
              color: "#9a3412",
              fontWeight: 600,
            }}
          >
            ⚕️ Bu dori faqat retsept bilan beriladi
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 16,
          }}
        >
          {[
            [
              "💰 Narxi",
              med.discount ? (
                <>
                  <span
                    style={{
                      textDecoration: "line-through",
                      color: "#94a3b8",
                      fontSize: 13,
                    }}
                  >
                    {med.price.toLocaleString()}
                  </span>
                  <br />
                  <strong style={{ color: "#1a56db" }}>
                    {fp.toLocaleString()} so'm
                  </strong>
                </>
              ) : (
                <strong>{fp.toLocaleString()} so'm</strong>
              ),
            ],
            [
              "📍 Masofa",
              `${med.distance} · ${med.location.split(" ").slice(0, 2).join(" ")}`,
            ],
            ["👁 Ko'rishlar", `${med.views} marta`],
            ["📦 Mavjud", med.stock ? "✅ Bor" : "❌ Yo'q"],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                background: "#f8fafc",
                borderRadius: 12,
                padding: "10px 12px",
              }}
            >
              <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>
                {k}
              </div>
              <div style={{ fontSize: 13, color: "#0f172a", fontWeight: 500 }}>
                {v}
              </div>
            </div>
          ))}
        </div>

        <InfoBlock label="📋 Ta'rif" text={med.desc} />
        <InfoBlock label="🧪 Tarkib" text={med.ingredients} />
        <div
          style={{
            marginBottom: 16,
            background: "#fef2f2",
            borderRadius: 12,
            padding: "10px 14px",
          }}
        >
          <div
            style={{
              fontWeight: 600,
              fontSize: 12,
              color: "#991b1b",
              marginBottom: 4,
            }}
          >
            ⚠️ Nojo'ya ta'sirlar
          </div>
          <div style={{ fontSize: 12, color: "#b91c1c" }}>
            {med.sideEffects}
          </div>
        </div>

        {med.stock && (
          <>
            <div
              style={{
                fontWeight: 600,
                fontSize: 13,
                color: "#0f172a",
                marginBottom: 10,
              }}
            >
              Yetkazib berish usuli
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                marginBottom: 16,
              }}
            >
              {[
                {
                  t: "delivery",
                  icon: "🚚",
                  label: "Dostavka",
                  fee: 3000,
                  sub: "Eshigingizga yetkazamiz",
                },
                {
                  t: "pickup",
                  icon: "🏪",
                  label: "O'zim olaman",
                  fee: 1000,
                  sub: "Dorixonadan olib ketish",
                },
              ].map((o) => (
                <div
                  key={o.t}
                  onClick={() => setDelivType(o.t)}
                  style={{
                    border: `2px solid ${delivType === o.t ? "#1a56db" : "#e2e8f0"}`,
                    borderRadius: 14,
                    padding: "12px 14px",
                    cursor: "pointer",
                    background: delivType === o.t ? "#ebf5ff" : "#fff",
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    transition: "all 0.18s",
                  }}
                >
                  <span style={{ fontSize: 24 }}>{o.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 14,
                        color: "#0f172a",
                      }}
                    >
                      {o.label}
                    </div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>
                      {o.sub}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontWeight: 700,
                        color: "#1a56db",
                        fontSize: 14,
                      }}
                    >
                      +{o.fee.toLocaleString()}
                    </div>
                    <div style={{ fontSize: 10, color: "#94a3b8" }}>so'm</div>
                  </div>
                </div>
              ))}
            </div>
            {delivType && (
              <div
                style={{
                  background: "#f0fdf4",
                  borderRadius: 12,
                  padding: 12,
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "#475569",
                    marginBottom: 4,
                  }}
                >
                  <span>Dori:</span>
                  <span>{fp.toLocaleString()} so'm</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "#475569",
                    marginBottom: 4,
                  }}
                >
                  <span>Yetkazib berish:</span>
                  <span>+{delivFee.toLocaleString()} so'm</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#0f172a",
                    paddingTop: 8,
                    borderTop: "1px solid #d1fae5",
                  }}
                >
                  <span>Jami:</span>
                  <span style={{ color: "#0e9f6e" }}>
                    {(fp + delivFee).toLocaleString()} so'm
                  </span>
                </div>
              </div>
            )}
            <button
              onClick={addToCart}
              disabled={!delivType || !!inCart}
              style={{
                width: "100%",
                padding: 14,
                background: inCart
                  ? "#d1fae5"
                  : delivType
                    ? "linear-gradient(135deg,#1a56db,#0e9f6e)"
                    : "#e2e8f0",
                border: "none",
                borderRadius: 14,
                color: inCart ? "#065f46" : delivType ? "#fff" : "#94a3b8",
                fontWeight: 700,
                fontSize: 15,
                cursor: delivType && !inCart ? "pointer" : "default",
                transition: "all 0.2s",
              }}
            >
              {inCart ? "✓ Savatda" : "Savatga qo'shish"}
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}

function InfoBlock({ label, text }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          fontWeight: 600,
          fontSize: 13,
          color: "#0f172a",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.6 }}>
        {text}
      </div>
    </div>
  );
}

/* ── MED CARD ────────────────────────────────────────────── */
function MedCard({ med, cart, onAddCart, onWishlist, wishlist, showToast }) {
  const [detail, setDetail] = useState(false);
  const inCart = cart.find((c) => c.id === med.id);
  const inWish = wishlist.includes(med.id);
  const fp = med.discount
    ? Math.round(med.price * (1 - med.discount / 100))
    : med.price;

  return (
    <>
      <div
        className="animate-fadeIn"
        onClick={() => setDetail(true)}
        style={{
          background: "#fff",
          borderRadius: 20,
          padding: 14,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          border: "1px solid #f1f5f9",
          cursor: "pointer",
        }}
      >
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <div
            style={{
              width: 58,
              height: 58,
              background: med.stock ? "#f0f9ff" : "#f8fafc",
              borderRadius: 15,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              flexShrink: 0,
              position: "relative",
            }}
          >
            {med.img}
            {med.discount > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: -4,
                  right: -4,
                  background: "#ef4444",
                  color: "#fff",
                  borderRadius: "50%",
                  width: 20,
                  height: 20,
                  fontSize: 9,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                -{med.discount}%
              </div>
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 14,
                    color: "#0f172a",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {med.name}
                </div>
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>
                  {med.brand}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onWishlist(med.id);
                }}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: 18,
                  cursor: "pointer",
                  padding: "0 0 0 6px",
                  flexShrink: 0,
                }}
              >
                {inWish ? "❤️" : "🤍"}
              </button>
            </div>
            <StarRow rating={med.rating} reviews={med.reviews} />
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 3 }}>
              📍 {med.distance} ·{" "}
              {med.location.split(" ").slice(0, 3).join(" ")}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 8,
              }}
            >
              <div>
                {med.discount > 0 && (
                  <div
                    style={{
                      fontSize: 11,
                      color: "#94a3b8",
                      textDecoration: "line-through",
                    }}
                  >
                    {med.price.toLocaleString()} so'm
                  </div>
                )}
                <div
                  style={{ fontWeight: 800, fontSize: 16, color: "#1a56db" }}
                >
                  {fp.toLocaleString()}{" "}
                  <span
                    style={{ fontSize: 11, fontWeight: 500, color: "#64748b" }}
                  >
                    so'm
                  </span>
                </div>
              </div>
              {!med.stock ? (
                <div
                  style={{
                    background: "#fef2f2",
                    color: "#991b1b",
                    borderRadius: 10,
                    padding: "5px 10px",
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  Tugagan
                </div>
              ) : inCart ? (
                <div
                  style={{
                    background: "#d1fae5",
                    color: "#065f46",
                    borderRadius: 10,
                    padding: "5px 10px",
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  ✓ Savatda
                </div>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDetail(true);
                  }}
                  style={{
                    background: "linear-gradient(135deg,#1a56db,#0e9f6e)",
                    border: "none",
                    borderRadius: 12,
                    padding: "7px 14px",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  Buyurtma
                </button>
              )}
            </div>
            {med.prescription && (
              <div
                style={{
                  fontSize: 10,
                  color: "#f97316",
                  fontWeight: 600,
                  marginTop: 4,
                }}
              >
                ⚕️ Retsept kerak
              </div>
            )}
          </div>
        </div>
      </div>
      {detail && (
        <MedDetail
          med={med}
          cart={cart}
          onAddCart={(item) => {
            onAddCart(item);
            showToast("Savatga qo'shildi!", "success");
          }}
          onWishlist={onWishlist}
          wishlist={wishlist}
          onClose={() => setDetail(false)}
        />
      )}
    </>
  );
}

/* ── HOME SCREEN ─────────────────────────────────────────── */
function HomeScreen({
  user,
  cart,
  onAddCart,
  onNav,
  wishlist,
  onWishlist,
  showToast,
  medicines,
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Barchasi");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [priceMax, setPriceMax] = useState(30000);
  const [onlyStock, setOnlyStock] = useState(false);
  const [onlyDiscount, setOnlyDiscount] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const t = setInterval(
      () => setBanner((b) => (b + 1) % BANNERS.length),
      4000,
    );
    return () => clearInterval(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...medicines];
    if (q)
      list = list.filter(
        (m) =>
          m.name.toLowerCase().includes(q.toLowerCase()) ||
          m.category.toLowerCase().includes(q.toLowerCase()) ||
          m.brand.toLowerCase().includes(q.toLowerCase()),
      );
    if (cat !== "Barchasi") list = list.filter((m) => m.category === cat);
    if (onlyStock) list = list.filter((m) => m.stock);
    if (onlyDiscount) list = list.filter((m) => m.discount > 0);
    list = list.filter((m) => m.price <= priceMax);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    else if (sort === "popular") list.sort((a, b) => b.views - a.views);
    return list;
  }, [q, cat, sort, onlyStock, onlyDiscount, priceMax, medicines]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const bann = BANNERS[banner];
  const hasFilter = onlyStock || onlyDiscount;

  return (
    <div
      style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 80 }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg,#0f172a 0%,#1e429f 100%)",
          padding: "20px 16px 32px",
          borderRadius: "0 0 32px 32px",
          boxShadow: "0 4px 20px rgba(15,23,42,0.3)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div>
            <div
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              Xush kelibsiz 👋
            </div>
            <div
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: 18,
                marginTop: 2,
              }}
            >
              {user.name.split(" ")[0]}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              onClick={() => onNav("notifications")}
              style={{
                width: 38,
                height: 38,
                background: "rgba(255,255,255,0.12)",
                border: "none",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                cursor: "pointer",
                position: "relative",
              }}
            >
              🔔
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  width: 8,
                  height: 8,
                  background: "#ef4444",
                  borderRadius: "50%",
                  border: "2px solid #1e429f",
                }}
              />
            </button>
            <div
              onClick={() => onNav("cart")}
              style={{
                width: 38,
                height: 38,
                background: "rgba(255,255,255,0.12)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                cursor: "pointer",
                position: "relative",
              }}
            >
              🛒
              {cartCount > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: -4,
                    right: -4,
                    background: "#ef4444",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 17,
                    height: 17,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 700,
                    border: "2px solid #1e429f",
                  }}
                >
                  {cartCount}
                </div>
              )}
            </div>
            <div onClick={() => onNav("profile")} style={{ cursor: "pointer" }}>
              <Avatar user={user} size={38} />
            </div>
          </div>
        </div>
        {/* Search */}
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            padding: "11px 14px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}
        >
          <span style={{ fontSize: 16, flexShrink: 0 }}>🔍</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Dori, brend yoki toifani qidiring..."
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: 13,
              fontFamily: "Inter, sans-serif",
              color: "#0f172a",
              minWidth: 0,
            }}
          />
          {q && (
            <span
              onClick={() => setQ("")}
              style={{
                cursor: "pointer",
                color: "#94a3b8",
                fontSize: 16,
                flexShrink: 0,
              }}
            >
              ✕
            </span>
          )}
          <div
            onClick={() => setShowFilters(true)}
            style={{
              width: 32,
              height: 32,
              background: hasFilter ? "#1a56db" : "#f1f5f9",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <span style={{ color: hasFilter ? "#fff" : "#475569" }}>⚙</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 14px 0" }}>
        {/* Banner */}
        {!q && (
          <div
            onClick={() => bann.cat && setCat(bann.cat)}
            style={{
              background: `linear-gradient(135deg,${bann.from},${bann.to})`,
              borderRadius: 20,
              padding: "16px 18px",
              marginBottom: 16,
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                position: "absolute",
                right: -8,
                top: -8,
                fontSize: 70,
                opacity: 0.15,
              }}
            >
              {bann.emoji}
            </div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "rgba(255,255,255,0.7)",
                letterSpacing: "1px",
                marginBottom: 4,
              }}
            >
              💥 AKSIYA
            </div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 17,
                color: "#fff",
                marginBottom: 2,
              }}
            >
              {bann.title}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.8)",
                marginBottom: 12,
              }}
            >
              {bann.sub}
            </div>
            <div style={{ display: "flex", gap: 5 }}>
              {BANNERS.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: i === banner ? 20 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === banner ? "#fff" : "rgba(255,255,255,0.4)",
                    transition: "width 0.3s",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Quick stats */}
        {!q && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 10,
              marginBottom: 16,
            }}
          >
            {[
              { icon: "💊", val: medicines.length, label: "Dori turi" },
              { icon: "🚚", val: "30 min", label: "Yetkazish" },
              { icon: "⭐", val: "4.7", label: "Reyting" },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: "12px 10px",
                  textAlign: "center",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
                <div
                  style={{ fontWeight: 800, fontSize: 14, color: "#0f172a" }}
                >
                  {s.val}
                </div>
                <div style={{ fontSize: 10, color: "#64748b", marginTop: 1 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Categories */}
        <div
          style={{
            display: "flex",
            gap: 7,
            overflowX: "auto",
            paddingBottom: 10,
            marginBottom: 12,
          }}
        >
          {CATEGORIES.map((c) => (
            <Pill key={c} active={cat === c} onClick={() => setCat(c)}>
              {c === "Barchasi" ? "🏠 Barchasi" : c}
            </Pill>
          ))}
        </div>

        {/* Sort row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <div style={{ fontSize: 13, color: "#64748b" }}>
            {q ? (
              <>
                <span style={{ fontWeight: 700, color: "#0f172a" }}>"{q}"</span>{" "}
                — {filtered.length} natija
              </>
            ) : (
              <span style={{ fontWeight: 600, color: "#0f172a" }}>{cat}</span>
            )}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{
              fontSize: 12,
              border: "1.5px solid #e2e8f0",
              borderRadius: 10,
              padding: "5px 8px",
              background: "#fff",
              color: "#475569",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="default">Standart</option>
            <option value="price-asc">Narx ↑</option>
            <option value="price-desc">Narx ↓</option>
            <option value="rating">Reyting</option>
            <option value="popular">Mashhur</option>
          </select>
        </div>

        {/* List */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>🔍</div>
            <div
              style={{
                fontWeight: 700,
                fontSize: 16,
                color: "#0f172a",
                marginBottom: 6,
              }}
            >
              Natija topilmadi
            </div>
            <div style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>
              Boshqa so'z bilan qidiring
            </div>
            <button
              onClick={() => {
                setQ("");
                setCat("Barchasi");
              }}
              style={{
                padding: "10px 20px",
                background: "#1a56db",
                border: "none",
                borderRadius: 12,
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Tozalash
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.map((m) => (
              <MedCard
                key={m.id}
                med={m}
                cart={cart}
                onAddCart={onAddCart}
                onWishlist={onWishlist}
                wishlist={wishlist}
                showToast={showToast}
              />
            ))}
          </div>
        )}

        {/* Tips */}
        {!q && (
          <div style={{ marginTop: 20 }}>
            <div
              style={{
                fontWeight: 700,
                fontSize: 15,
                color: "#0f172a",
                marginBottom: 12,
              }}
            >
              💡 Sog'liq maslahatlari
            </div>
            <div
              style={{
                display: "flex",
                gap: 12,
                overflowX: "auto",
                paddingBottom: 6,
              }}
            >
              {TIPS.map((t) => (
                <div
                  key={t.id}
                  style={{
                    background: "#fff",
                    borderRadius: 16,
                    padding: 14,
                    minWidth: 200,
                    flexShrink: 0,
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  }}
                >
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{t.icon}</div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      color: "#0f172a",
                      marginBottom: 4,
                    }}
                  >
                    {t.title}
                  </div>
                  <div
                    style={{ fontSize: 11, color: "#64748b", lineHeight: 1.5 }}
                  >
                    {t.body}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pharmacies */}
        {!q && (
          <div style={{ marginTop: 20, marginBottom: 8 }}>
            <div
              style={{
                fontWeight: 700,
                fontSize: 15,
                color: "#0f172a",
                marginBottom: 12,
              }}
            >
              🏪 Dorixonalarimiz
            </div>
            {PHARMACIES.map((ph) => (
              <div
                key={ph.id}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  padding: 14,
                  marginBottom: 10,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                }}
              >
                <div style={{ fontSize: 28 }}>{ph.emergency ? "🏥" : "🏪"}</div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{ fontWeight: 600, fontSize: 14, color: "#0f172a" }}
                  >
                    {ph.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>
                    📍 {ph.address}
                  </div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>
                    🕐 {ph.hours}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{ fontSize: 12, color: "#f59e0b", fontWeight: 600 }}
                  >
                    ⭐ {ph.rating}
                  </div>
                  {ph.emergency && (
                    <div
                      style={{
                        fontSize: 10,
                        color: "#0e9f6e",
                        fontWeight: 600,
                        marginTop: 2,
                      }}
                    >
                      24/7
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filters modal */}
      {showFilters && (
        <Modal title="Filtrlar" onClose={() => setShowFilters(false)}>
          <div>
            <div style={{ marginBottom: 16 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 13,
                  color: "#0f172a",
                  marginBottom: 8,
                }}
              >
                Maksimal narx: {priceMax.toLocaleString()} so'm
              </div>
              <input
                type="range"
                min={1000}
                max={30000}
                step={500}
                value={priceMax}
                onChange={(e) => setPriceMax(+e.target.value)}
                style={{ width: "100%" }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                  color: "#94a3b8",
                  marginTop: 4,
                }}
              >
                <span>1,000</span>
                <span>30,000 so'm</span>
              </div>
            </div>
            {[
              ["Faqat mavjud dorilar", onlyStock, setOnlyStock],
              ["Faqat aksiyali dorilar", onlyDiscount, setOnlyDiscount],
            ].map(([label, val, setter]) => (
              <div
                key={label}
                onClick={() => setter(!val)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom: "1px solid #f1f5f9",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{ fontSize: 14, color: "#0f172a", fontWeight: 500 }}
                >
                  {label}
                </span>
                <Toggle value={val} onChange={setter} />
              </div>
            ))}
            <button
              onClick={() => setShowFilters(false)}
              style={{
                width: "100%",
                marginTop: 16,
                padding: 14,
                background: "#1a56db",
                border: "none",
                borderRadius: 14,
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
              }}
            >
              Qo'llash
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ── SALE SCREEN ─────────────────────────────────────────── */
function SaleScreen({
  cart,
  onAddCart,
  onWishlist,
  wishlist,
  showToast,
  medicines,
}) {
  const sale = medicines
    .filter((m) => m.discount > 0)
    .sort((a, b) => b.discount - a.discount);
  return (
    <div
      style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 80 }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#f97316,#ef4444)",
          padding: "20px 16px 28px",
          borderRadius: "0 0 28px 28px",
        }}
      >
        <div
          style={{
            color: "rgba(255,255,255,0.8)",
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "1px",
            marginBottom: 4,
          }}
        >
          🔥 CHEGIRMALAR
        </div>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 22 }}>
          Bugungi aksiyalar
        </div>
        <div
          style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 4 }}
        >
          {sale.length} ta mahsulotda chegirma bor
        </div>
      </div>
      <div style={{ padding: 14 }}>
        <div
          style={{
            display: "flex",
            gap: 10,
            overflowX: "auto",
            paddingBottom: 12,
            marginBottom: 4,
          }}
        >
          {[10, 15, 20, 25, 30].map((d) => {
            const n = medicines.filter((m) => m.discount >= d).length;
            return (
              <div
                key={d}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "8px 14px",
                  flexShrink: 0,
                  textAlign: "center",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{ fontWeight: 800, color: "#ef4444", fontSize: 15 }}
                >
                  -{d}%+
                </div>
                <div style={{ fontSize: 10, color: "#64748b", marginTop: 1 }}>
                  {n} ta
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {sale.map((m) => (
            <MedCard
              key={m.id}
              med={m}
              cart={cart}
              onAddCart={onAddCart}
              onWishlist={onWishlist}
              wishlist={wishlist}
              showToast={showToast}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── CART SCREEN ─────────────────────────────────────────── */
function CartScreen({ cart, onRemove, onUpdateQty, onClear, user, showToast }) {
  const [step, setStep] = useState("cart");
  const [address, setAddress] = useState(user.address || "");
  const [note, setNote] = useState("");
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);

  const subtotal = cart.reduce(
    (s, i) => s + (i.finalPrice + i.deliveryFee) * i.qty,
    0,
  );
  const promoAmt = Math.round((subtotal * discount) / 100);
  const total = subtotal - promoAmt;

  function applyPromo() {
    const p = PROMOS[promo.toUpperCase()];
    if (p) {
      setDiscount(p);
      showToast(`Promo-kod qo'llandi! -${p}%`, "success");
    } else showToast("Noto'g'ri promo-kod", "error");
  }

  function placeOrder() {
    const users = ls("medUsers", []);
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx > -1) {
      const pts = Math.floor(total / 1000);
      users[idx].orders = [
        ...(users[idx].orders || []),
        {
          id: Date.now(),
          items: cart,
          total,
          address,
          note,
          date: new Date().toLocaleString("uz-UZ"),
          status: "Qabul qilindi",
        },
      ];
      users[idx].points = (users[idx].points || 0) + pts;
      lss("medUsers", users);
    }
    onClear();
    setStep("success");
  }

  if (step === "success")
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 32,
          background: "#f8fafc",
        }}
      >
        <div
          className="animate-bounce2"
          style={{ fontSize: 80, marginBottom: 16 }}
        >
          🎉
        </div>
        <div
          style={{
            fontWeight: 800,
            fontSize: 24,
            color: "#0f172a",
            marginBottom: 8,
            textAlign: "center",
          }}
        >
          Buyurtma qabul qilindi!
        </div>
        <div
          style={{
            color: "#64748b",
            textAlign: "center",
            fontSize: 14,
            lineHeight: 1.6,
            marginBottom: 8,
          }}
        >
          Tez orada operator siz bilan bog'lanadi.
        </div>
        <div
          style={{
            background: "#f0fdf4",
            borderRadius: 14,
            padding: 14,
            marginBottom: 28,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 12, color: "#065f46", fontWeight: 600 }}>
            +{Math.floor(total / 1000)} ball qo'shildi 🏅
          </div>
        </div>
        <button
          onClick={() => setStep("cart")}
          style={{
            padding: "14px 32px",
            background: "linear-gradient(135deg,#1a56db,#0e9f6e)",
            border: "none",
            borderRadius: 16,
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          Bosh sahifa
        </button>
      </div>
    );

  if (step === "address")
    return (
      <div
        style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 80 }}
      >
        <div
          style={{
            background: "linear-gradient(135deg,#1a56db,#0e9f6e)",
            padding: "20px 16px 24px",
            borderRadius: "0 0 24px 24px",
          }}
        >
          <button
            onClick={() => setStep("cart")}
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "none",
              borderRadius: 10,
              padding: "6px 12px",
              color: "#fff",
              fontSize: 13,
              cursor: "pointer",
              marginBottom: 12,
            }}
          >
            ← Orqaga
          </button>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>
            Yetkazib berish
          </div>
        </div>
        <div style={{ padding: 16 }}>
          {[
            [
              "📍 Manzil",
              address,
              setAddress,
              "Shahar, ko'cha, uy raqami...",
              3,
            ],
            ["📝 Izoh (ixtiyoriy)", note, setNote, "Kuryerga izoh...", 2],
          ].map(([label, val, setter, ph, rows]) => (
            <div
              key={label}
              style={{
                background: "#fff",
                borderRadius: 20,
                padding: 18,
                marginBottom: 14,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 14,
                  color: "#0f172a",
                  marginBottom: 12,
                }}
              >
                {label}
              </div>
              <textarea
                value={val}
                onChange={(e) => setter(e.target.value)}
                placeholder={ph}
                rows={rows}
                style={{
                  width: "100%",
                  border: "1.5px solid #e2e8f0",
                  borderRadius: 12,
                  padding: "11px 14px",
                  fontSize: 13,
                  fontFamily: "Inter, sans-serif",
                  resize: "none",
                  outline: "none",
                  color: "#0f172a",
                  boxSizing: "border-box",
                }}
              />
            </div>
          ))}
          <div
            style={{
              background: "#fff",
              borderRadius: 20,
              padding: 18,
              marginBottom: 14,
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                fontWeight: 600,
                fontSize: 14,
                color: "#0f172a",
                marginBottom: 12,
              }}
            >
              🎟 Promo-kod
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <input
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="FIRST10, MEDEX20..."
                style={{
                  flex: 1,
                  border: "1.5px solid #e2e8f0",
                  borderRadius: 12,
                  padding: "11px 14px",
                  fontSize: 13,
                  fontFamily: "Inter, sans-serif",
                  outline: "none",
                  textTransform: "uppercase",
                }}
              />
              <button
                onClick={applyPromo}
                style={{
                  padding: "0 16px",
                  background: "#1a56db",
                  border: "none",
                  borderRadius: 12,
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                OK
              </button>
            </div>
            {discount > 0 && (
              <div
                style={{
                  marginTop: 8,
                  fontSize: 12,
                  color: "#065f46",
                  fontWeight: 600,
                }}
              >
                ✓ -{discount}% chegirma qo'llandi
              </div>
            )}
            <div style={{ marginTop: 8, fontSize: 11, color: "#94a3b8" }}>
              Sinab ko'ring: FIRST10 · MEDEX20 · HEALTH15
            </div>
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 20,
              padding: 18,
              marginBottom: 16,
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                color: "#475569",
                marginBottom: 8,
              }}
            >
              <span>Mahsulotlar:</span>
              <span>{subtotal.toLocaleString()} so'm</span>
            </div>
            {discount > 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                  color: "#0e9f6e",
                  marginBottom: 8,
                }}
              >
                <span>Chegirma (-{discount}%):</span>
                <span>-{promoAmt.toLocaleString()} so'm</span>
              </div>
            )}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 800,
                fontSize: 17,
                color: "#0f172a",
                borderTop: "1px solid #f1f5f9",
                paddingTop: 10,
                marginTop: 4,
              }}
            >
              <span>Jami:</span>
              <span style={{ color: "#1a56db" }}>
                {total.toLocaleString()} so'm
              </span>
            </div>
          </div>
          <button
            onClick={placeOrder}
            disabled={!address}
            style={{
              width: "100%",
              padding: 16,
              background: address
                ? "linear-gradient(135deg,#1a56db,#0e9f6e)"
                : "#e2e8f0",
              border: "none",
              borderRadius: 16,
              color: address ? "#fff" : "#94a3b8",
              fontWeight: 700,
              fontSize: 15,
              cursor: address ? "pointer" : "default",
            }}
          >
            Buyurtmani tasdiqlash 🚀
          </button>
        </div>
      </div>
    );

  return (
    <div
      style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 90 }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#0f172a,#1e429f)",
          padding: "20px 16px 24px",
          borderRadius: "0 0 24px 24px",
        }}
      >
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>
          🛒 Savat
        </div>
        <div
          style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 4 }}
        >
          {cart.length} ta mahsulot
        </div>
      </div>
      <div style={{ padding: 14 }}>
        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
            <div
              style={{
                fontWeight: 700,
                fontSize: 17,
                color: "#0f172a",
                marginBottom: 8,
              }}
            >
              Savat bo'sh
            </div>
            <div style={{ fontSize: 13, color: "#64748b" }}>
              Dori qo'shing va buyurtma bering
            </div>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  padding: 14,
                  marginBottom: 10,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ fontSize: 30 }}>{item.img}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 14,
                        color: "#0f172a",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.name}
                    </div>
                    <div
                      style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}
                    >
                      {item.deliveryType === "delivery"
                        ? "🚚 Dostavka"
                        : "🏪 O'zim olaman"}{" "}
                      · +{item.deliveryFee.toLocaleString()} so'm
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 8,
                      }}
                    >
                      <div
                        style={{
                          fontWeight: 700,
                          color: "#1a56db",
                          fontSize: 15,
                        }}
                      >
                        {(
                          (item.finalPrice + item.deliveryFee) *
                          item.qty
                        ).toLocaleString()}{" "}
                        so'm
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <button
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                          style={{
                            width: 28,
                            height: 28,
                            background: "#f1f5f9",
                            border: "none",
                            borderRadius: 8,
                            fontWeight: 700,
                            cursor: "pointer",
                            fontSize: 14,
                          }}
                        >
                          −
                        </button>
                        <span
                          style={{
                            fontWeight: 600,
                            fontSize: 14,
                            minWidth: 20,
                            textAlign: "center",
                          }}
                        >
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                          style={{
                            width: 28,
                            height: 28,
                            background: "#ebf5ff",
                            border: "none",
                            borderRadius: 8,
                            fontWeight: 700,
                            cursor: "pointer",
                            fontSize: 14,
                            color: "#1a56db",
                          }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    style={{
                      width: 28,
                      height: 28,
                      background: "#fef2f2",
                      border: "none",
                      borderRadius: 8,
                      color: "#ef4444",
                      cursor: "pointer",
                      fontSize: 14,
                      flexShrink: 0,
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: 16,
                marginTop: 4,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#0f172a",
                }}
              >
                <span>Jami:</span>
                <span style={{ color: "#1a56db" }}>
                  {subtotal.toLocaleString()} so'm
                </span>
              </div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>
                Yetkazib berish narxi qo'shilgan
              </div>
            </div>
          </>
        )}
      </div>
      {cart.length > 0 && (
        <div
          style={{
            position: "fixed",
            bottom: 70,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: 430,
            padding: "10px 14px",
            background: "rgba(248,250,252,0.95)",
            backdropFilter: "blur(10px)",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <button
            onClick={() => setStep("address")}
            style={{
              width: "100%",
              padding: 15,
              background: "linear-gradient(135deg,#1a56db,#0e9f6e)",
              border: "none",
              borderRadius: 16,
              color: "#fff",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Buyurtma berish → {subtotal.toLocaleString()} so'm
          </button>
        </div>
      )}
    </div>
  );
}

/* ── WISHLIST SCREEN ─────────────────────────────────────── */
function WishlistScreen({
  wishlist,
  onWishlist,
  cart,
  onAddCart,
  showToast,
  medicines,
}) {
  const items = medicines.filter((m) => wishlist.includes(m.id));
  return (
    <div
      style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 80 }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#7c3aed,#1a56db)",
          padding: "20px 16px 28px",
          borderRadius: "0 0 28px 28px",
        }}
      >
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>
          ❤️ Sevimlilar
        </div>
        <div
          style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 4 }}
        >
          {items.length} ta saqlangan
        </div>
      </div>
      <div style={{ padding: 14 }}>
        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🤍</div>
            <div
              style={{
                fontWeight: 700,
                fontSize: 17,
                color: "#0f172a",
                marginBottom: 8,
              }}
            >
              Hali hech narsa yo'q
            </div>
            <div style={{ fontSize: 13, color: "#64748b" }}>
              Dori kartasidagi ❤️ ni bosing
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {items.map((m) => (
              <MedCard
                key={m.id}
                med={m}
                cart={cart}
                onAddCart={onAddCart}
                onWishlist={onWishlist}
                wishlist={wishlist}
                showToast={showToast}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── PROFILE SCREEN ──────────────────────────────────────── */
function ProfileScreen({ user, onLogout, onUpdateUser, showToast }) {
  const [tab, setTab] = useState("info");
  const fileRef = useRef();
  const freshUser = ls("medUsers", []).find((u) => u.id === user.id) || user;
  const orders = freshUser.orders || [];
  const pts = freshUser.points || 0;
  const level =
    pts < 100
      ? "Yangi"
      : pts < 500
        ? "Doimiy"
        : pts < 1000
          ? "VIP"
          : "Platinum";
  const levelColors = {
    Yangi: "#64748b",
    Doimiy: "#0e9f6e",
    VIP: "#1a56db",
    Platinum: "#7c3aed",
  };
  const LEVEL_GOALS = { Yangi: 100, Doimiy: 500, VIP: 1000, Platinum: 9999 };
  const progress = Math.min(100, Math.round((pts / LEVEL_GOALS[level]) * 100));

  function handlePhoto(e) {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => {
      const users = ls("medUsers", []);
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx > -1) {
        users[idx].photo = ev.target.result;
        lss("medUsers", users);
        onUpdateUser({ ...users[idx] });
      }
      showToast("Rasm yangilandi", "success");
    };
    r.readAsDataURL(f);
  }

  return (
    <div
      style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 80 }}
    >
      <div
        style={{
          background: "linear-gradient(145deg,#0f172a,#1e429f)",
          padding: "24px 16px 32px",
          borderRadius: "0 0 32px 32px",
          textAlign: "center",
        }}
      >
        <div
          onClick={() => fileRef.current.click()}
          style={{
            cursor: "pointer",
            position: "relative",
            display: "inline-block",
            marginBottom: 12,
          }}
        >
          <Avatar user={user} size={80} />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              background: "#f97316",
              borderRadius: "50%",
              width: 26,
              height: 26,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              border: "2px solid #1e429f",
            }}
          >
            📷
          </div>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handlePhoto}
          style={{ display: "none" }}
        />
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>
          {user.name}
        </div>
        <div
          style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 2 }}
        >
          {user.email}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            marginTop: 10,
          }}
        >
          <div
            style={{
              background: levelColors[level] + "33",
              border: `1px solid ${levelColors[level]}44`,
              borderRadius: 20,
              padding: "4px 14px",
              fontSize: 12,
              fontWeight: 700,
              color: levelColors[level],
            }}
          >
            🏅 {level}
          </div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>
            {pts} ball
          </div>
        </div>
        <div style={{ margin: "14px auto 0", maxWidth: 240 }}>
          <div
            style={{
              height: 6,
              background: "rgba(255,255,255,0.15)",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: progress + "%",
                background: "linear-gradient(90deg,#0e9f6e,#1a56db)",
                borderRadius: 4,
                transition: "width 0.5s",
              }}
            />
          </div>
          <div
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.5)",
              marginTop: 4,
            }}
          >
            {pts} / {LEVEL_GOALS[level]} ball — keyingi daraja
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 10,
            marginTop: 16,
          }}
        >
          {[
            ["📦", orders.length, "Buyurtma"],
            ["❤️", freshUser.wishlist?.length || 0, "Sevimli"],
            ["🚀", pts, "Ball"],
          ].map(([ic, v, l]) => (
            <div
              key={l}
              style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: 14,
                padding: 10,
              }}
            >
              <div style={{ fontSize: 18, marginBottom: 4 }}>{ic}</div>
              <div style={{ fontWeight: 800, color: "#fff", fontSize: 16 }}>
                {v}
              </div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}>
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "14px 14px 0" }}>
        <div
          style={{
            display: "flex",
            background: "#fff",
            borderRadius: 14,
            padding: 4,
            marginBottom: 14,
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          }}
        >
          {[
            ["info", "👤 Ma'lumot"],
            ["orders", "📦 Buyurtmalar"],
            ["settings", "⚙️ Sozlamalar"],
          ].map(([t, l]) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1,
                padding: "8px 6px",
                border: "none",
                borderRadius: 10,
                background: tab === t ? "#1a56db" : "transparent",
                color: tab === t ? "#fff" : "#64748b",
                fontWeight: tab === t ? 700 : 400,
                fontSize: 11,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {l}
            </button>
          ))}
        </div>

        {tab === "info" && (
          <div className="animate-fadeIn">
            {[
              ["👤 Ism", user.name],
              ["📧 Email", user.email],
              ["📞 Telefon", user.phone || "Kiritilmagan"],
              ["📅 Ro'yxatdan", freshUser.joinDate || "—"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: "12px 16px",
                  marginBottom: 8,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
              >
                <span style={{ fontSize: 13, color: "#64748b" }}>{k}</span>
                <span
                  style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "orders" && (
          <div className="animate-fadeIn">
            {orders.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 20px",
                  color: "#94a3b8",
                }}
              >
                <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
                <div>Buyurtmalar yo'q</div>
              </div>
            ) : (
              orders
                .slice()
                .reverse()
                .map((o) => (
                  <div
                    key={o.id}
                    style={{
                      background: "#fff",
                      borderRadius: 16,
                      padding: 14,
                      marginBottom: 10,
                      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <div style={{ fontSize: 12, color: "#64748b" }}>
                        {o.date}
                      </div>
                      <div
                        style={{
                          background: "#d1fae5",
                          color: "#065f46",
                          fontSize: 11,
                          fontWeight: 600,
                          borderRadius: 8,
                          padding: "2px 8px",
                        }}
                      >
                        {o.status || "Qabul qilindi"}
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 6,
                        flexWrap: "wrap",
                        marginBottom: 8,
                      }}
                    >
                      {(o.items || []).map((it) => (
                        <span
                          key={it.id}
                          style={{
                            fontSize: 11,
                            background: "#f1f5f9",
                            borderRadius: 8,
                            padding: "4px 8px",
                            color: "#475569",
                          }}
                        >
                          {it.img} {it.name}
                        </span>
                      ))}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        borderTop: "1px solid #f1f5f9",
                        paddingTop: 8,
                      }}
                    >
                      <div style={{ fontSize: 12, color: "#64748b" }}>
                        {(o.items || []).length} ta mahsulot
                      </div>
                      <div
                        style={{
                          fontWeight: 700,
                          color: "#1a56db",
                          fontSize: 14,
                        }}
                      >
                        {(o.total || 0).toLocaleString()} so'm
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {tab === "settings" && (
          <div className="animate-fadeIn">
            {[
              ["🔔 Bildirishnomalar", "Yangi aksiyalar haqida xabar olish"],
              ["🌙 Qorong'i rejim", "(Tez orada)"],
              ["🗣 Til", "O'zbek"],
              ["📍 Manzilni saqlash", "Tezkor buyurtma uchun"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: "12px 16px",
                  marginBottom: 8,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
              >
                <div>
                  <div
                    style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}
                  >
                    {k}
                  </div>
                  <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>
                    {v}
                  </div>
                </div>
                <div
                  style={{
                    width: 40,
                    height: 22,
                    background: "#1a56db",
                    borderRadius: 11,
                    position: "relative",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 2,
                      right: 2,
                      width: 18,
                      height: 18,
                      background: "#fff",
                      borderRadius: "50%",
                    }}
                  />
                </div>
              </div>
            ))}
            <button
              onClick={onLogout}
              style={{
                width: "100%",
                marginTop: 8,
                padding: 14,
                background: "#fef2f2",
                border: "1.5px solid #fecaca",
                borderRadius: 14,
                color: "#ef4444",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
              }}
            >
              🚪 Chiqish
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── NOTIFICATIONS SCREEN ────────────────────────────────── */
function NotificationsScreen() {
  const NOTIFS = [
    {
      id: 1,
      title: "🔥 Yangi aksiya!",
      body: "Vitamin C ga 30% chegirma. Bugun oxirgi kun!",
      time: "10 daq oldin",
    },
    {
      id: 2,
      title: "📦 Buyurtmangiz yo'lda",
      body: "Kuryeringiz 15-20 daqiqada yetib keladi.",
      time: "1 soat oldin",
    },
    {
      id: 3,
      title: "🎁 Chegirma kodi",
      body: "HEALTH15 kodini ishlating va 15% tejang!",
      time: "3 soat oldin",
    },
    {
      id: 4,
      title: "⭐ Baho bering",
      body: "So'nggi buyurtmangizni baholang.",
      time: "Kecha",
    },
  ];
  return (
    <div
      style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 80 }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#0f172a,#1e429f)",
          padding: "20px 16px 28px",
          borderRadius: "0 0 28px 28px",
        }}
      >
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>
          🔔 Bildirishnomalar
        </div>
      </div>
      <div style={{ padding: 14 }}>
        {NOTIFS.map((n) => (
          <div
            key={n.id}
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: 14,
              marginBottom: 10,
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>
                {n.title}
              </div>
              <div style={{ fontSize: 10, color: "#94a3b8" }}>{n.time}</div>
            </div>
            <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
              {n.body}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── ADMIN LOGIN ─────────────────────────────────────────── */
function AdminLogin({ onLogin }) {
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function check() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    if (code === "0000") {
      onLogin();
    } else {
      setErr("Noto'g'ri kod! To'g'ri kod: 0000");
      setCode("");
    }
    setLoading(false);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(145deg,#0f172a,#1e293b)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          background: "#1e293b",
          border: "1px solid #334155",
          borderRadius: 24,
          padding: 32,
          width: "100%",
          maxWidth: 340,
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>🔐</div>
          <div style={{ fontWeight: 800, fontSize: 20, color: "#f1f5f9" }}>
            Admin Panel
          </div>
          <div style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>
            4 xonali maxfiy kodni kiriting
          </div>
        </div>
        {err && (
          <div
            style={{
              background: "#450a0a",
              color: "#fca5a5",
              borderRadius: 12,
              padding: "10px 14px",
              marginBottom: 16,
              fontSize: 13,
              textAlign: "center",
            }}
          >
            {err}
          </div>
        )}
        <input
          type="password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
          placeholder="● ● ● ●"
          maxLength={4}
          style={{
            width: "100%",
            padding: 16,
            background: "#0f172a",
            border: `2px solid ${code ? "#1a56db" : "#334155"}`,
            borderRadius: 14,
            fontSize: 24,
            outline: "none",
            textAlign: "center",
            letterSpacing: 12,
            color: "#f1f5f9",
            fontFamily: "Inter, sans-serif",
            marginBottom: 16,
            transition: "border 0.2s",
            boxSizing: "border-box",
          }}
        />
        <button
          onClick={check}
          disabled={loading || code.length !== 4}
          style={{
            width: "100%",
            padding: 14,
            background:
              code.length === 4
                ? "linear-gradient(135deg,#1a56db,#0e9f6e)"
                : "#334155",
            border: "none",
            borderRadius: 14,
            color: code.length === 4 ? "#fff" : "#64748b",
            fontWeight: 700,
            fontSize: 15,
            cursor: code.length === 4 ? "pointer" : "default",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          {loading ? (
            <>
              <span
                className="animate-spin2"
                style={{
                  width: 18,
                  height: 18,
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderTop: "2px solid #fff",
                  borderRadius: "50%",
                  display: "inline-block",
                }}
              />{" "}
              Tekshirilmoqda...
            </>
          ) : (
            "Kirish →"
          )}
        </button>
      </div>
    </div>
  );
}

/* ── ADMIN PANEL ─────────────────────────────────────────── */
function AdminPanel({ onExit, medicines, setMedicines }) {
  const [tab, setTab] = useState("dashboard");
  const [newMed, setNewMed] = useState({
    name: "",
    brand: "",
    price: "",
    category: CATEGORIES[1],
    distance: "1.0 km",
    location: "",
    img: "💊",
    discount: 0,
    desc: "",
    ingredients: "",
    sideEffects: "",
    prescription: false,
  });
  const [editId, setEditId] = useState(null);
  const [editPrice, setEditPrice] = useState("");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);

  const users = ls("medUsers", []);
  const allOrders = users.flatMap((u) =>
    (u.orders || []).map((o) => ({ ...o, userName: u.name })),
  );
  const totalRevenue = allOrders.reduce((s, o) => s + (o.total || 0), 0);
  const avgOrder = allOrders.length
    ? Math.round(totalRevenue / allOrders.length)
    : 0;

  function showT(m, t = "success") {
    setToast({ msg: m, type: t });
    setTimeout(() => setToast(null), 3000);
  }

  function addMed() {
    if (!newMed.name || !newMed.price) {
      showT("Iltimos, nom va narxni kiriting", "error");
      return;
    }
    const m = {
      ...newMed,
      id: Date.now(),
      price: +newMed.price,
      discount: +newMed.discount,
      rating: 4.5,
      reviews: 0,
      stock: true,
      views: 0,
      liked: false,
    };
    const updated = [...medicines, m];
    setMedicines(updated);
    lss("adminMeds", updated);
    setNewMed({
      name: "",
      brand: "",
      price: "",
      category: CATEGORIES[1],
      distance: "1.0 km",
      location: "",
      img: "💊",
      discount: 0,
      desc: "",
      ingredients: "",
      sideEffects: "",
      prescription: false,
    });
    showT("Dori muvaffaqiyatli qo'shildi!");
  }

  function deleteMed(id) {
    const u = medicines.filter((m) => m.id !== id);
    setMedicines(u);
    lss("adminMeds", u);
    showT("Dori o'chirildi", "info");
  }
  function toggleStock(id) {
    const u = medicines.map((m) =>
      m.id === id ? { ...m, stock: !m.stock } : m,
    );
    setMedicines(u);
    lss("adminMeds", u);
  }
  function savePrice(id) {
    const u = medicines.map((m) =>
      m.id === id ? { ...m, price: +editPrice } : m,
    );
    setMedicines(u);
    lss("adminMeds", u);
    setEditId(null);
    showT("Narx yangilandi!");
  }

  const filtMeds = medicines.filter(
    (m) => !search || m.name.toLowerCase().includes(search.toLowerCase()),
  );

  const dInp = {
    width: "100%",
    padding: "11px 14px",
    background: "#0f172a",
    border: "1px solid #334155",
    borderRadius: 12,
    color: "#f1f5f9",
    fontSize: 13,
    outline: "none",
    fontFamily: "Inter, sans-serif",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{ background: "#0f172a", minHeight: "100vh", paddingBottom: 80 }}
    >
      {toast && (
        <Toast
          msg={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div
        style={{
          background: "linear-gradient(135deg,#111827,#1e3a8a)",
          padding: "20px 14px 14px",
          boxShadow: "0 2px 20px rgba(0,0,0,0.4)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <div>
            <div
              style={{
                color: "#94a3b8",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "1px",
              }}
            >
              ADMIN PANEL
            </div>
            <div style={{ color: "#f1f5f9", fontWeight: 800, fontSize: 18 }}>
              MedExpress
            </div>
          </div>
          <button
            onClick={onExit}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12,
              padding: "8px 14px",
              color: "#94a3b8",
              fontWeight: 600,
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            ← Chiqish
          </button>
        </div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
          {[
            ["dashboard", "📊"],
            ["medicines", "💊"],
            ["users", "👥"],
            ["orders", "📦"],
          ].map(([t, ic]) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                whiteSpace: "nowrap",
                padding: "8px 14px",
                borderRadius: 20,
                border: "none",
                background: tab === t ? "#1a56db" : "rgba(255,255,255,0.07)",
                color: tab === t ? "#fff" : "#94a3b8",
                fontWeight: tab === t ? 700 : 400,
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              {ic} {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 14 }}>
        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div className="animate-fadeIn">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginBottom: 14,
              }}
            >
              {[
                ["💊", "Dorilar", medicines.length, "#1a56db"],
                ["📦", "Buyurtmalar", allOrders.length, "#0e9f6e"],
                ["👥", "Foydalanuvchilar", users.length, "#7c3aed"],
                [
                  "💰",
                  "Daromad",
                  totalRevenue.toLocaleString() + " so'm",
                  "#f97316",
                ],
                [
                  "⭐",
                  "O'rtacha buyurtma",
                  avgOrder.toLocaleString() + " so'm",
                  "#06b6d4",
                ],
                [
                  "🔥",
                  "Aksiyali",
                  medicines.filter((m) => m.discount > 0).length,
                  "#ef4444",
                ],
              ].map(([ic, l, v, c]) => (
                <div
                  key={l}
                  style={{
                    background: "#1e293b",
                    borderRadius: 16,
                    padding: 14,
                    border: "1px solid #334155",
                  }}
                >
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{ic}</div>
                  <div
                    style={{
                      color: "#f1f5f9",
                      fontWeight: 800,
                      fontSize: 17,
                      lineHeight: 1.2,
                    }}
                  >
                    {v}
                  </div>
                  <div style={{ color: "#64748b", fontSize: 11, marginTop: 3 }}>
                    {l}
                  </div>
                  <div
                    style={{
                      height: 3,
                      background: c + "33",
                      borderRadius: 2,
                      marginTop: 8,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: "70%",
                        background: c,
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                background: "#1e293b",
                borderRadius: 16,
                padding: 14,
                border: "1px solid #334155",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  color: "#f1f5f9",
                  fontWeight: 700,
                  fontSize: 14,
                  marginBottom: 12,
                }}
              >
                So'nggi buyurtmalar
              </div>
              {allOrders.length === 0 ? (
                <div
                  style={{
                    color: "#475569",
                    textAlign: "center",
                    padding: "24px 0",
                    fontSize: 13,
                  }}
                >
                  Hali buyurtma yo'q
                </div>
              ) : (
                allOrders
                  .slice(-5)
                  .reverse()
                  .map((o) => (
                    <div
                      key={o.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "10px 0",
                        borderBottom: "1px solid #334155",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            color: "#f1f5f9",
                            fontSize: 13,
                            fontWeight: 500,
                          }}
                        >
                          {o.userName}
                        </div>
                        <div
                          style={{
                            color: "#475569",
                            fontSize: 11,
                            marginTop: 2,
                          }}
                        >
                          {o.date}
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div
                          style={{
                            color: "#0e9f6e",
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                        >
                          {(o.total || 0).toLocaleString()} so'm
                        </div>
                        <div
                          style={{
                            background: "#16a34a22",
                            color: "#16a34a",
                            fontSize: 10,
                            fontWeight: 600,
                            borderRadius: 6,
                            padding: "2px 6px",
                            marginTop: 2,
                          }}
                        >
                          Qabul qilindi
                        </div>
                      </div>
                    </div>
                  ))
              )}
            </div>
            <div
              style={{
                background: "#1e293b",
                borderRadius: 16,
                padding: 14,
                border: "1px solid #334155",
              }}
            >
              <div
                style={{
                  color: "#f1f5f9",
                  fontWeight: 700,
                  fontSize: 14,
                  marginBottom: 12,
                }}
              >
                Kategoriyalar bo'yicha
              </div>
              {CATEGORIES.slice(1).map((c) => {
                const cnt = medicines.filter((m) => m.category === c).length;
                const pct = Math.round((cnt / medicines.length) * 100) || 0;
                return (
                  <div key={c} style={{ marginBottom: 10 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 12,
                        color: "#94a3b8",
                        marginBottom: 4,
                      }}
                    >
                      <span>{c}</span>
                      <span>{cnt} ta</span>
                    </div>
                    <div
                      style={{
                        height: 6,
                        background: "#334155",
                        borderRadius: 4,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: pct + "%",
                          background: "linear-gradient(90deg,#1a56db,#0e9f6e)",
                          borderRadius: 4,
                          transition: "width 0.5s",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* MEDICINES */}
        {tab === "medicines" && (
          <div className="animate-fadeIn">
            <div
              style={{
                background: "#1e293b",
                borderRadius: 16,
                padding: 14,
                marginBottom: 12,
                border: "1px solid #334155",
              }}
            >
              <div
                style={{
                  color: "#f1f5f9",
                  fontWeight: 700,
                  fontSize: 14,
                  marginBottom: 12,
                }}
              >
                ➕ Yangi dori qo'shish
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 6,
                  flexWrap: "wrap",
                  marginBottom: 10,
                }}
              >
                {EMOJIS.map((e) => (
                  <button
                    key={e}
                    onClick={() => setNewMed((f) => ({ ...f, img: e }))}
                    style={{
                      width: 36,
                      height: 36,
                      fontSize: 20,
                      background: newMed.img === e ? "#1a56db" : "#0f172a",
                      border: `2px solid ${newMed.img === e ? "#1a56db" : "#334155"}`,
                      borderRadius: 10,
                      cursor: "pointer",
                    }}
                  >
                    {e}
                  </button>
                ))}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                {[
                  ["Nomi *", "name", ""],
                  ["Brend", "brand", ""],
                  ["Narxi *", "price", ""],
                  ["Masofa", "distance", "1.0 km"],
                ].map(([l, k, ph]) => (
                  <div key={k}>
                    <div
                      style={{
                        color: "#64748b",
                        fontSize: 11,
                        marginBottom: 4,
                      }}
                    >
                      {l}
                    </div>
                    <input
                      value={newMed[k]}
                      onChange={(e) =>
                        setNewMed((f) => ({ ...f, [k]: e.target.value }))
                      }
                      placeholder={ph}
                      style={dInp}
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: 8 }}>
                <div
                  style={{ color: "#64748b", fontSize: 11, marginBottom: 4 }}
                >
                  Manzil
                </div>
                <input
                  value={newMed.location}
                  onChange={(e) =>
                    setNewMed((f) => ({ ...f, location: e.target.value }))
                  }
                  style={dInp}
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <div>
                  <div
                    style={{ color: "#64748b", fontSize: 11, marginBottom: 4 }}
                  >
                    Kategoriya
                  </div>
                  <select
                    value={newMed.category}
                    onChange={(e) =>
                      setNewMed((f) => ({ ...f, category: e.target.value }))
                    }
                    style={dInp}
                  >
                    {CATEGORIES.slice(1).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div
                    style={{ color: "#64748b", fontSize: 11, marginBottom: 4 }}
                  >
                    Chegirma (%)
                  </div>
                  <input
                    type="number"
                    value={newMed.discount}
                    onChange={(e) =>
                      setNewMed((f) => ({ ...f, discount: +e.target.value }))
                    }
                    min={0}
                    max={100}
                    style={dInp}
                  />
                </div>
              </div>
              <div style={{ marginBottom: 8 }}>
                <div
                  style={{ color: "#64748b", fontSize: 11, marginBottom: 4 }}
                >
                  Ta'rif
                </div>
                <textarea
                  value={newMed.desc}
                  onChange={(e) =>
                    setNewMed((f) => ({ ...f, desc: e.target.value }))
                  }
                  rows={2}
                  style={{ ...dInp, resize: "none" }}
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                {[
                  ["Tarkib", "ingredients"],
                  ["Nojo'ya ta'sirlar", "sideEffects"],
                ].map(([l, k]) => (
                  <div key={k}>
                    <div
                      style={{
                        color: "#64748b",
                        fontSize: 11,
                        marginBottom: 4,
                      }}
                    >
                      {l}
                    </div>
                    <input
                      value={newMed[k]}
                      onChange={(e) =>
                        setNewMed((f) => ({ ...f, [k]: e.target.value }))
                      }
                      style={dInp}
                    />
                  </div>
                ))}
              </div>
              <div
                onClick={() =>
                  setNewMed((f) => ({ ...f, prescription: !f.prescription }))
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  cursor: "pointer",
                  marginBottom: 12,
                }}
              >
                <Toggle
                  value={newMed.prescription}
                  onChange={(v) =>
                    setNewMed((f) => ({ ...f, prescription: v }))
                  }
                />
                <span style={{ color: "#94a3b8", fontSize: 13 }}>
                  Retsept talab qilinadi
                </span>
              </div>
              <button
                onClick={addMed}
                style={{
                  width: "100%",
                  padding: 12,
                  background: "linear-gradient(135deg,#1a56db,#0e9f6e)",
                  border: "none",
                  borderRadius: 12,
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontSize: 14,
                }}
              >
                Dori qo'shish
              </button>
            </div>
            <div
              style={{
                background: "#1e293b",
                borderRadius: 14,
                padding: "10px 14px",
                marginBottom: 10,
                border: "1px solid #334155",
              }}
            >
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Dori qidirish..."
                style={{ ...dInp, padding: "8px 12px" }}
              />
            </div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 8 }}>
              {filtMeds.length} ta dori
            </div>
            {filtMeds.map((m) => (
              <div
                key={m.id}
                style={{
                  background: "#1e293b",
                  borderRadius: 14,
                  padding: 12,
                  marginBottom: 8,
                  border: "1px solid #334155",
                }}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ fontSize: 26 }}>{m.img}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 8,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            color: "#f1f5f9",
                            fontWeight: 600,
                            fontSize: 14,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {m.name}
                        </div>
                        <div
                          style={{
                            color: "#64748b",
                            fontSize: 11,
                            marginTop: 1,
                          }}
                        >
                          {m.brand} · {m.category}
                        </div>
                      </div>
                      {editId === m.id ? (
                        <div
                          style={{
                            display: "flex",
                            gap: 6,
                            alignItems: "center",
                            flexShrink: 0,
                          }}
                        >
                          <input
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            style={{ width: 80, ...dInp, padding: "5px 8px" }}
                            autoFocus
                          />
                          <button
                            onClick={() => savePrice(m.id)}
                            style={{
                              background: "#0e9f6e",
                              border: "none",
                              borderRadius: 8,
                              padding: "5px 8px",
                              color: "#fff",
                              cursor: "pointer",
                              fontSize: 12,
                            }}
                          >
                            ✓
                          </button>
                          <button
                            onClick={() => setEditId(null)}
                            style={{
                              background: "#ef4444",
                              border: "none",
                              borderRadius: 8,
                              padding: "5px 8px",
                              color: "#fff",
                              cursor: "pointer",
                              fontSize: 12,
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setEditId(m.id);
                            setEditPrice(String(m.price));
                          }}
                          style={{
                            background: "#1a56db22",
                            border: "1px solid #1a56db44",
                            borderRadius: 8,
                            padding: "4px 8px",
                            color: "#60a5fa",
                            cursor: "pointer",
                            fontSize: 11,
                            fontWeight: 600,
                            flexShrink: 0,
                          }}
                        >
                          ✏️ {m.price.toLocaleString()}
                        </button>
                      )}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        marginTop: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        onClick={() => toggleStock(m.id)}
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          padding: "3px 8px",
                          borderRadius: 8,
                          border: "none",
                          background: m.stock ? "#16a34a22" : "#dc262622",
                          color: m.stock ? "#16a34a" : "#dc2626",
                          cursor: "pointer",
                        }}
                      >
                        {m.stock ? "✓ Mavjud" : "✕ Tugagan"}
                      </button>
                      {m.discount > 0 && (
                        <span
                          style={{
                            fontSize: 10,
                            background: "#dc262622",
                            color: "#dc2626",
                            borderRadius: 8,
                            padding: "3px 8px",
                            fontWeight: 600,
                          }}
                        >
                          -{m.discount}%
                        </span>
                      )}
                      {m.prescription && (
                        <span
                          style={{
                            fontSize: 10,
                            background: "#f9731622",
                            color: "#f97316",
                            borderRadius: 8,
                            padding: "3px 8px",
                            fontWeight: 600,
                          }}
                        >
                          ⚕️ Retsept
                        </span>
                      )}
                      <button
                        onClick={() => {
                          if (window.confirm("Dorini o'chirasizmi?"))
                            deleteMed(m.id);
                        }}
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          padding: "3px 8px",
                          borderRadius: 8,
                          border: "none",
                          background: "#ef444422",
                          color: "#ef4444",
                          cursor: "pointer",
                          marginLeft: "auto",
                        }}
                      >
                        🗑 O'chirish
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* USERS */}
        {tab === "users" && (
          <div className="animate-fadeIn">
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 10 }}>
              {users.length} ta foydalanuvchi
            </div>
            {users.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  color: "#475569",
                }}
              >
                <div style={{ fontSize: 48, marginBottom: 12 }}>👥</div>
                <div>Hali foydalanuvchi yo'q</div>
              </div>
            ) : (
              users.map((u) => (
                <div
                  key={u.id}
                  style={{
                    background: "#1e293b",
                    borderRadius: 14,
                    padding: 14,
                    marginBottom: 10,
                    border: "1px solid #334155",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                      alignItems: "center",
                      marginBottom: 8,
                    }}
                  >
                    <Avatar user={u} size={42} />
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          color: "#f1f5f9",
                          fontWeight: 600,
                          fontSize: 14,
                        }}
                      >
                        {u.name}
                      </div>
                      <div style={{ color: "#64748b", fontSize: 12 }}>
                        {u.email}
                      </div>
                    </div>
                    <div
                      style={{
                        background: "#1a56db22",
                        color: "#60a5fa",
                        fontSize: 11,
                        fontWeight: 700,
                        borderRadius: 10,
                        padding: "4px 10px",
                      }}
                    >
                      {u.points || 0} ball
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[
                      ["📦", (u.orders || []).length, "Buyurtma"],
                      ["❤️", (u.wishlist || []).length, "Sevimli"],
                    ].map(([ic, v, l]) => (
                      <div
                        key={l}
                        style={{
                          flex: 1,
                          background: "#0f172a",
                          borderRadius: 10,
                          padding: 8,
                          textAlign: "center",
                        }}
                      >
                        <div style={{ fontSize: 16 }}>{ic}</div>
                        <div
                          style={{
                            color: "#f1f5f9",
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                        >
                          {v}
                        </div>
                        <div style={{ color: "#475569", fontSize: 10 }}>
                          {l}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ORDERS */}
        {tab === "orders" && (
          <div className="animate-fadeIn">
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 10 }}>
              {allOrders.length} ta buyurtma · Jami:{" "}
              {totalRevenue.toLocaleString()} so'm
            </div>
            {allOrders.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  color: "#475569",
                }}
              >
                <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
                <div>Hali buyurtma yo'q</div>
              </div>
            ) : (
              allOrders
                .slice()
                .reverse()
                .map((o) => (
                  <div
                    key={o.id}
                    style={{
                      background: "#1e293b",
                      borderRadius: 14,
                      padding: 14,
                      marginBottom: 10,
                      border: "1px solid #334155",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <div style={{ color: "#94a3b8", fontSize: 12 }}>
                        {o.date}
                      </div>
                      <div
                        style={{
                          background: "#16a34a22",
                          color: "#16a34a",
                          fontSize: 11,
                          fontWeight: 600,
                          borderRadius: 8,
                          padding: "2px 8px",
                        }}
                      >
                        {o.status || "Qabul qilindi"}
                      </div>
                    </div>
                    <div
                      style={{
                        color: "#f1f5f9",
                        fontWeight: 600,
                        fontSize: 14,
                        marginBottom: 4,
                      }}
                    >
                      👤 {o.userName}
                    </div>
                    {o.address && (
                      <div
                        style={{
                          color: "#64748b",
                          fontSize: 12,
                          marginBottom: 8,
                        }}
                      >
                        📍 {o.address}
                      </div>
                    )}
                    <div
                      style={{
                        display: "flex",
                        gap: 5,
                        flexWrap: "wrap",
                        marginBottom: 8,
                      }}
                    >
                      {(o.items || []).map((it) => (
                        <span
                          key={it.id}
                          style={{
                            fontSize: 11,
                            background: "#0f172a",
                            borderRadius: 8,
                            padding: "3px 8px",
                            color: "#94a3b8",
                          }}
                        >
                          {it.img} {it.name}
                        </span>
                      ))}
                    </div>
                    <div
                      style={{
                        borderTop: "1px solid #334155",
                        paddingTop: 8,
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span style={{ color: "#64748b", fontSize: 12 }}>
                        {(o.items || []).length} ta mahsulot
                      </span>
                      <span
                        style={{
                          color: "#0e9f6e",
                          fontWeight: 700,
                          fontSize: 14,
                        }}
                      >
                        {(o.total || 0).toLocaleString()} so'm
                      </span>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── BOTTOM NAV ──────────────────────────────────────────── */
function BottomNav({ active, onNav, cartCount, wishCount }) {
  const tabs = [
    { id: "home", icon: "🏠", label: "Bosh" },
    { id: "sale", icon: "🔥", label: "Aksiya" },
    { id: "wishlist", icon: "❤️", label: "Sevimli" },
    { id: "cart", icon: "🛒", label: "Savat" },
    { id: "profile", icon: "👤", label: "Profil" },
  ];
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
        maxWidth: 430,
        background: "rgba(255,255,255,0.97)",
        backdropFilter: "blur(16px)",
        borderTop: "1px solid #e2e8f0",
        display: "flex",
        zIndex: 200,
        boxShadow: "0 -4px 24px rgba(0,0,0,0.07)",
      }}
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onNav(t.id)}
          style={{
            flex: 1,
            padding: "10px 4px 12px",
            border: "none",
            background: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            position: "relative",
          }}
        >
          <div style={{ position: "relative" }}>
            <span
              style={{
                fontSize: 20,
                filter:
                  active === t.id ? "none" : "grayscale(40%) opacity(0.6)",
              }}
            >
              {t.icon}
            </span>
            {t.id === "cart" && cartCount > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: -5,
                  right: -6,
                  background: "#ef4444",
                  color: "#fff",
                  borderRadius: "50%",
                  width: 15,
                  height: 15,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  fontWeight: 700,
                  border: "1.5px solid #fff",
                }}
              >
                {cartCount}
              </div>
            )}
            {t.id === "wishlist" && wishCount > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: -5,
                  right: -6,
                  background: "#7c3aed",
                  color: "#fff",
                  borderRadius: "50%",
                  width: 15,
                  height: 15,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  fontWeight: 700,
                  border: "1.5px solid #fff",
                }}
              >
                {wishCount}
              </div>
            )}
          </div>
          <span
            style={{
              fontSize: 9,
              fontWeight: active === t.id ? 700 : 400,
              color: active === t.id ? "#1a56db" : "#94a3b8",
              letterSpacing: "0.2px",
            }}
          >
            {t.label}
          </span>
          {active === t.id && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: 28,
                height: 2.5,
                background: "linear-gradient(90deg,#1a56db,#0e9f6e)",
                borderRadius: "0 0 3px 3px",
              }}
            />
          )}
        </button>
      ))}
    </div>
  );
}

/* ── ROOT APP ────────────────────────────────────────────── */
export default function App() {
  const [appScreen, setAppScreen] = useState("splash"); // splash | auth | app | adminlogin | admin
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState(null);
  const [medicines, setMedicines] = useState(() =>
    ls("adminMeds", INIT_MEDICINES),
  );

  function showToast(msg, type = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function handleLogin(u) {
    setUser(u);
    setWishlist(u.wishlist || []);
    setAppScreen("app");
  }
  function handleLogout() {
    setUser(null);
    setCart([]);
    setWishlist([]);
    setAppScreen("auth");
    setAuthMode("login");
  }

  function addToCart(item) {
    setCart((prev) => {
      const ex = prev.find((c) => c.id === item.id);
      return ex
        ? prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
        : [...prev, { ...item, qty: 1 }];
    });
  }
  function removeFromCart(id) {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }
  function updateQty(id, qty) {
    if (qty < 1) {
      removeFromCart(id);
      return;
    }
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, qty } : c)));
  }

  function toggleWishlist(id) {
    const nw = wishlist.includes(id)
      ? wishlist.filter((x) => x !== id)
      : [...wishlist, id];
    setWishlist(nw);
    const users = ls("medUsers", []);
    const idx = users.findIndex((u) => u.id === user?.id);
    if (idx > -1) {
      users[idx].wishlist = nw;
      lss("medUsers", users);
    }
    showToast(
      wishlist.includes(id)
        ? "Sevimlilardan olib tashlandi"
        : "Sevimlilariga qo'shildi",
      wishlist.includes(id) ? "info" : "success",
    );
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  if (appScreen === "splash")
    return <SplashScreen onDone={() => setAppScreen("auth")} />;
  if (appScreen === "auth")
    return (
      <AuthScreen
        mode={authMode}
        onLogin={handleLogin}
        onToggle={() =>
          setAuthMode((m) => (m === "login" ? "signup" : "login"))
        }
      />
    );
  if (appScreen === "adminlogin")
    return <AdminLogin onLogin={() => setAppScreen("admin")} />;
  if (appScreen === "admin")
    return (
      <AdminPanel
        onExit={() => setAppScreen(user ? "app" : "auth")}
        medicines={medicines}
        setMedicines={setMedicines}
      />
    );

  return (
    <div style={{ position: "relative" }}>
      {toast && (
        <Toast
          msg={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      {tab === "home" && (
        <HomeScreen
          user={user}
          cart={cart}
          onAddCart={addToCart}
          onNav={setTab}
          wishlist={wishlist}
          onWishlist={toggleWishlist}
          showToast={showToast}
          medicines={medicines}
        />
      )}
      {tab === "sale" && (
        <SaleScreen
          cart={cart}
          onAddCart={addToCart}
          onWishlist={toggleWishlist}
          wishlist={wishlist}
          showToast={showToast}
          medicines={medicines}
        />
      )}
      {tab === "wishlist" && (
        <WishlistScreen
          wishlist={wishlist}
          onWishlist={toggleWishlist}
          cart={cart}
          onAddCart={addToCart}
          showToast={showToast}
          medicines={medicines}
        />
      )}
      {tab === "cart" && (
        <CartScreen
          cart={cart}
          onRemove={removeFromCart}
          onUpdateQty={updateQty}
          onClear={() => setCart([])}
          user={user}
          showToast={showToast}
        />
      )}
      {tab === "profile" && (
        <ProfileScreen
          user={user}
          onLogout={handleLogout}
          onUpdateUser={setUser}
          showToast={showToast}
        />
      )}
      {tab === "notifications" && <NotificationsScreen />}
      <BottomNav
        active={tab}
        onNav={setTab}
        cartCount={cartCount}
        wishCount={wishlist.length}
      />
      <button
        onClick={() => setAppScreen("adminlogin")}
        style={{
          position: "fixed",
          bottom: 84,
          right: 16,
          width: 44,
          height: 44,
          background: "linear-gradient(135deg,#0f172a,#1e429f)",
          border: "none",
          borderRadius: "50%",
          color: "#fff",
          fontSize: 18,
          cursor: "pointer",
          boxShadow: "0 4px 14px rgba(15,23,42,0.4)",
          zIndex: 150,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        ⚙️
      </button>
    </div>
  );
}
