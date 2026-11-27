"use client";

import React, { useState } from "react";
import { auth, db } from "../lib/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { Store, ShieldCheck, Zap, Truck, CreditCard, TrendingUp, CheckCircle2, ArrowLeft } from "lucide-react";

export default function HomePage() {
  const [showAuth, setShowAuth] = useState(false);
  const [isRegister, setIsRegister] = useState(true);
  const [storeName, setStoreName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (isRegister) {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        const slug = storeName
          .trim()
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9\u0600-\u06FF-]/g, "");

        await setDoc(doc(db, "stores", userCred.user.uid), {
          ownerId: userCred.user.uid,
          storeName,
          slug: slug || `store-${Date.now()}`,
          plan: "free",
          currency: "DZD",
          createdAt: serverTimestamp(),
        });

        setMessage({
          type: "success",
          text: `تم إنشاء متجرك "${storeName}" بنجاح! جاري تجهيز لوحة التحكم...`,
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage({
          type: "success",
          text: "تم تسجيل الدخول بنجاح! مرحباً بك في لوحة تحكم تيجيو.",
        });
      }
    } catch (err: any) {
      setMessage({
        type: "error",
        text: err.message || "حدث خطأ أثناء الاتصال، تأكد من تفعيل Email/Password في Firebase.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#031a14] via-[#062c22] to-[#02120e] text-white">
      {/* Navbar */}
      <header className="border-b border-emerald-800/40 backdrop-blur-md sticky top-0 z-50 bg-[#031a14]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-[#031a14] font-black text-xl shadow-lg shadow-amber-500/20">
              T
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-l from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                تيجيو | Tijyo
              </span>
              <span className="block text-[11px] text-emerald-300/80">منصة التجارة الإلكترونية الذكية</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setIsRegister(false);
                setShowAuth(true);
              }}
              className="px-4 py-2 text-sm font-semibold text-emerald-200 hover:text-amber-300 transition"
            >
              دخول التجار
            </button>
            <button
              onClick={() => {
                setIsRegister(true);
                setShowAuth(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-[#031a14] font-bold text-sm shadow-lg shadow-amber-500/20 hover:brightness-110 transition"
            >
              ابدأ مجاناً
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/60 border border-amber-400/30 text-amber-300 text-xs font-bold mb-6">
            <Zap className="w-4 h-4" />
            <span>الجيل الجديد من منصات التجارة الإلكترونية في الجزائر والعالم العربي</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black leading-tight mb-6">
            أطلق متجرك الإلكتروني{" "}
            <span className="bg-gradient-to-l from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              بمواصفات عالمية
            </span>{" "}
            في أقل من 60 ثانية
          </h1>

          <p className="text-lg sm:text-xl text-emerald-100/80 mb-10 leading-relaxed max-w-2xl mx-auto">
            صُممت منصة <strong>تيجيو</strong> لمضاعفة مبيعاتك: صفحات هبوط فائقة السرعة، طلب مباشر بنقرة واحدة، دعم الدفع عند الاستلام وبريدي موب، وربط ذكي مع شركات التوصيل لـ 58 ولاية.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setIsRegister(true);
                setShowAuth(true);
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-[#031a14] font-black text-lg shadow-xl shadow-amber-500/25 hover:scale-[1.02] transition flex items-center justify-center gap-2"
            >
              <span>أنشئ متجرك الآن مجاناً</span>
              <ArrowLeft className="w-5 h-5" />
            </button>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-900/50 border border-emerald-700/60 text-emerald-100 font-bold text-lg hover:bg-emerald-800/50 transition"
            >
              اكتشف المميزات
            </a>
          </div>
        </div>

        {/* Auth Modal / Card */}
        {showAuth && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#062920] border border-amber-400/30 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
              <button
                onClick={() => setShowAuth(false)}
                className="absolute top-5 left-5 text-emerald-300 hover:text-white text-xl font-bold"
              >
                ✕
              </button>

              <h2 className="text-2xl font-black text-amber-300 mb-2">
                {isRegister ? "افتح متجرك على تيجيو" : "تسجيل الدخول للتجار"}
              </h2>
              <p className="text-sm text-emerald-200/80 mb-6">
                {isRegister
                  ? "ابدأ بالخطة المجانية بدون بطاقة بنكية وبدون عمولة على مبيعاتك."
                  : "أدخل بياناتك للوصول إلى منتجاتك وطلباتك."}
              </p>

              <form onSubmit={handleAuth} className="space-y-4">
                {isRegister && (
                  <div>
                    <label className="block text-xs font-bold text-emerald-200 mb-1.5">اسم المتجر</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: قصر الأنوثة للأزياء"
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#031a14] border border-emerald-700 text-white focus:border-amber-400 outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-emerald-200 mb-1.5">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    placeholder="merchant@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#031a14] border border-emerald-700 text-white focus:border-amber-400 outline-none"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-emerald-200 mb-1.5">كلمة المرور</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#031a14] border border-emerald-700 text-white focus:border-amber-400 outline-none"
                    dir="ltr"
                  />
                </div>

                {message && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold ${
                      message.type === "success"
                        ? "bg-emerald-500/20 border border-emerald-400 text-emerald-200"
                        : "bg-red-500/20 border border-red-400 text-red-200"
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-[#031a14] font-black text-base hover:brightness-110 transition disabled:opacity-50"
                >
                  {loading ? "جاري المعالجة..." : isRegister ? "إنشاء المتجر الآن" : "دخول"}
                </button>
              </form>

              <div className="mt-5 text-center text-xs text-emerald-200">
                {isRegister ? "لديك متجر بالفعل؟ " : "ليس لديك متجر بعد؟ "}
                <button
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-amber-300 font-bold underline"
                >
                  {isRegister ? "سجل الدخول" : "أنشئ متجرك مجاناً"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Features Grid */}
        <section id="features" className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Store className="w-7 h-7 text-amber-400" />,
              title: "متجر مستقل بهويتك",
              desc: "رابط خاص بمتجرك، شعارك، ألوانك، وتصنيفات منتجاتك بتجربة تسوق تنافس كبرى العلامات العالمية.",
            },
            {
              icon: <Truck className="w-7 h-7 text-amber-400" />,
              title: "توصيل 58 ولاية + COD",
              desc: "نموذج طلب ذكي يحسب تسعيرة التوصيل حسب الولاية والبلدية (للمنزل أو المكتب) لرفع نسبة تأكيد الطلبيات.",
            },
            {
              icon: <CreditCard className="w-7 h-7 text-amber-400" />,
              title: "دفع عند الاستلام وبريدي موب",
              desc: "مرونة كاملة لزبائنك مع إمكانية الدفع عند الاستلام أو إرفاق وصل الدفع عبر BaridiMob و CCP.",
            },
            {
              icon: <TrendingUp className="w-7 h-7 text-amber-400" />,
              title: "ربط بيكسل الإعلانات",
              desc: "تتبع دقيق لحملاتك الإعلانية على TikTok و Facebook و Google لقياس المبيعات وتحسين العائد.",
            },
            {
              icon: <ShieldCheck className="w-7 h-7 text-amber-400" />,
              title: "حماية من الطلبات الوهمية",
              desc: "نظام تحقق ذكي من أرقام الهواتف وتقييم سلوك المشترين لتقليل نسبة المرتجعات (Retour).",
            },
            {
              icon: <CheckCircle2 className="w-7 h-7 text-amber-400" />,
              title: "باقات مرنة لكل التجار",
              desc: "ابدأ مجاناً وتوسع مع باقات احترافية تمنحك ميزات متقدمة وتقارير أرباح لحظية.",
            },
          ].map((feat, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-emerald-950/60 border border-emerald-800/50 hover:border-amber-400/40 transition"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-900/80 flex items-center justify-center mb-4">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-amber-300 mb-2">{feat.title}</h3>
              <p className="text-sm text-emerald-100/75 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </section>

        {/* Pricing / Monetization Section */}
        <section className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-amber-300 mb-3">باقات الاشتراك للتجار</h2>
            <p className="text-emerald-200/80">نظام اشتراكات مصمم لنمو تجارتك</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: "البداية (مجانية)",
                price: "0 دج",
                period: "/ للأبد",
                features: ["حتى 20 منتج", "100 طلب شهرياً", "الدفع عند الاستلام وبريدي موب", "رابط متجر فرعي"],
                highlight: false,
              },
              {
                name: "المحترف (Pro)",
                price: "2,900 دج",
                period: "/ شهرياً",
                features: ["منتجات وطلبات غير محدودة", "ربط TikTok و Facebook Pixel", "ربط شركات التوصيل تلقائياً", "دومين خاص بمتجرك"],
                highlight: true,
              },
              {
                name: "الشركات (Business)",
                price: "6,500 دج",
                period: "/ شهرياً",
                features: ["كل مميزات المحترف", "إدارة فريق العمل والصلاحيات", "تقارير مالية متقدمة", "دعم فني VIP على مدار الساعة"],
                highlight: false,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`p-8 rounded-3xl border flex flex-col justify-between ${
                  plan.highlight
                    ? "bg-gradient-to-b from-emerald-900/90 to-[#041f18] border-amber-400 shadow-2xl shadow-amber-500/10"
                    : "bg-emerald-950/50 border-emerald-800/50"
                }`}
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-black text-amber-400">{plan.price}</span>
                    <span className="text-xs text-emerald-300">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-emerald-100">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setIsRegister(true);
                    setShowAuth(true);
                  }}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition ${
                    plan.highlight
                      ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-[#031a14]"
                      : "bg-emerald-800/60 text-white hover:bg-emerald-700"
                  }`}
                >
                  اختر الباقة
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-800/40 py-8 text-center text-xs text-emerald-300/70">
        © {new Date().getFullYear()} منصة تيجيو (Tijyo) — جميع الحقوق محفوظة. صُممت لرواد التجارة الإلكترونية.
      </footer>
    </div>
  );
}
