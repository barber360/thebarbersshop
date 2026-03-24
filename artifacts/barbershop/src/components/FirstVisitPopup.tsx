import { useState, useEffect, useRef } from "react";
import { X, Scissors } from "lucide-react";

// ====================================================================
// CONFIGURATION — Fill these in before going live
// ====================================================================
//
// ── EMAIL (Formspree — free up to 50 submissions/month) ──────────────
//   1. Go to https://formspree.io and sign up for a free account
//   2. Click "New Form" and set the recipient to: thebarbersshop2019@gmail.com
//   3. Copy your Form ID from the form URL (e.g. "xpzgdwqk" from /f/xpzgdwqk)
//   4. Replace "YOUR_FORMSPREE_FORM_ID" below with your actual Form ID
//
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_FORM_ID";
//
// ── WHATSAPP (CallMeBot — completely free, no backend needed) ─────────
//   IMPORTANT — The owner must activate CallMeBot ONCE before it works:
//   1. Save the number +34 644 59 73 22 in your phone contacts as "CallMeBot"
//   2. Send this EXACT message on WhatsApp to that number:
//      "I allow callmebot to send me messages"
//   3. Within seconds you'll receive a reply containing your API key
//   4. Replace "YOUR_CALLMEBOT_API_KEY" below with that key
//
//   Alternative: If CallMeBot stops working, sign up at https://ultramsg.com
//   (free trial), create a WhatsApp instance, and swap in the UltraMsg API
//   call below (commented out for reference).
//
const CALLMEBOT_PHONE = "17807608060"; // +1 780 760 8060 without the + sign
const CALLMEBOT_API_KEY = "YOUR_CALLMEBOT_API_KEY";
// ====================================================================

const STORAGE_SEEN_KEY = "tbs_popup_seen";
const STORAGE_LEADS_KEY = "tbs_popup_leads";

export function FirstVisitPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState(""); // hidden field — bots fill this, humans don't
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // If the visitor has already seen or closed the popup, never show it again
    if (localStorage.getItem(STORAGE_SEEN_KEY)) return;

    // Trigger 1: 10-second delay
    timerRef.current = setTimeout(() => {
      // Re-check at fire time in case it was set after mount (e.g. another tab)
      if (!localStorage.getItem(STORAGE_SEEN_KEY)) {
        setVisible(true);
      }
    }, 10000);

    // Trigger 2: Exit-intent — mouse leaves toward the top of the viewport
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5 && !localStorage.getItem(STORAGE_SEEN_KEY)) {
        setVisible(true);
        if (timerRef.current) clearTimeout(timerRef.current);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const close = () => {
    setVisible(false);
    localStorage.setItem(STORAGE_SEEN_KEY, "1");
  };

  const validate = () => {
    const errs: { email?: string; phone?: string } = {};
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!phone || phone.replace(/\D/g, "").length < 7) {
      errs.phone = "Please enter a valid phone number.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check — if this hidden field is filled, it's a bot
    if (honeypot) return;

    if (!validate()) return;

    setLoading(true);

    const timestamp = new Date().toLocaleString("en-CA", {
      timeZone: "America/Edmonton",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // ── 1. Email notification via Formspree ──────────────────────────
    // This sends an email to thebarbersshop2019@gmail.com with lead details.
    // Replace FORMSPREE_ENDPOINT at the top of this file with your Form ID.
    try {
      await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "New Lead — $10 Off Popup Claim",
          email,
          phone,
          promo_code: "WELCOME10",
          submitted_at: timestamp,
          _replyto: email,
        }),
      });
    } catch {
      // Silent fail — Formspree unavailable shouldn't block the user experience
    }

    // ── 2. WhatsApp notification via CallMeBot ────────────────────────
    // Sends a WhatsApp message to +17807608060.
    // See activation instructions at the top of this file.
    //
    // Alternative (UltraMsg): replace the fetch below with:
    // await fetch("https://api.ultramsg.com/YOUR_INSTANCE/messages/chat", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     token: "YOUR_ULTRAMSG_TOKEN",
    //     to: "+17807608060",
    //     body: `New Lead! Email: ${email} | Phone: ${phone} | Claimed: $10 Off | ${timestamp}`,
    //   }),
    // });
    try {
      const msg = encodeURIComponent(
        `New Lead! Email: ${email} | Phone: ${phone} | Claimed: $10 Off First Visit Promo | Time: ${timestamp}`
      );
      await fetch(
        `https://api.callmebot.com/whatsapp.php?phone=${CALLMEBOT_PHONE}&text=${msg}&apikey=${CALLMEBOT_API_KEY}`
      );
    } catch {
      // Silent fail — WhatsApp notification is best-effort
    }

    // ── 3. LocalStorage backup log ────────────────────────────────────
    // Keeps a local backup of all submissions in the visitor's browser.
    // Access via browser DevTools → Application → Local Storage → tbs_popup_leads
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_LEADS_KEY) || "[]");
      existing.push({ email, phone, promo: "WELCOME10", timestamp });
      localStorage.setItem(STORAGE_LEADS_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage errors
    }

    setLoading(false);
    setSubmitted(true);
    localStorage.setItem(STORAGE_SEEN_KEY, "1");
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
    >
      <div className="relative w-full max-w-md bg-[#111111] border border-[#e63232]/30 shadow-2xl shadow-black/80 animate-in fade-in zoom-in-95 duration-300">

        {/* Close button */}
        <button
          onClick={close}
          aria-label="Close offer"
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Red top accent stripe */}
        <div className="h-1 w-full bg-[#e63232]" />

        <div className="p-8">

          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="The Barbers Shop"
              className="h-14 w-auto object-contain"
            />
          </div>

          {!submitted ? (
            <>
              {/* Copy */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wide mb-2">
                  Welcome to The Barbers Shop
                </h2>
                <p className="text-[#e63232] font-bold tracking-widest uppercase text-sm mb-4">
                  New Client? Here's a Little Gift.
                </p>
                <p className="text-gray-300 font-light text-sm leading-relaxed">
                  Get{" "}
                  <strong className="text-white font-bold">$10 OFF</strong> your
                  first visit — enter your details below and we'll send your promo
                  code straight to your phone.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">

                {/* Honeypot — invisible to humans, filled by bots */}
                <input
                  type="text"
                  name="_gotcha"
                  value={honeypot}
                  onChange={e => setHoneypot(e.target.value)}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {/* Email */}
                <div>
                  <input
                    type="email"
                    placeholder="Email address *"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setErrors(prev => ({ ...prev, email: undefined })); }}
                    className={`w-full px-4 py-3 bg-[#1a1a1a] border text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#e63232] transition-colors ${
                      errors.email ? "border-red-500" : "border-[#2a2a2a]"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1 pl-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="tel"
                    placeholder="Phone number *"
                    value={phone}
                    onChange={e => { setPhone(e.target.value); setErrors(prev => ({ ...prev, phone: undefined })); }}
                    className={`w-full px-4 py-3 bg-[#1a1a1a] border text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#e63232] transition-colors ${
                      errors.phone ? "border-red-500" : "border-[#2a2a2a]"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1 pl-1">{errors.phone}</p>
                  )}
                </div>

                {/* CTA */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-[#e63232] text-white font-bold tracking-widest uppercase text-sm hover:bg-[#c82020] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Claim My $10 Off"}
                </button>

                <p className="text-gray-500 text-xs text-center">
                  One-time offer for new clients only. Valid on any service.
                </p>
              </form>
            </>
          ) : (
            /* Confirmation */
            <div className="text-center py-2">
              <div className="w-16 h-16 rounded-full bg-[#e63232]/20 border border-[#e63232]/40 flex items-center justify-center mx-auto mb-6">
                <Scissors className="w-7 h-7 text-[#e63232]" />
              </div>
              <h3 className="text-xl font-display font-bold text-white uppercase tracking-wide mb-4">
                You're All Set!
              </h3>
              <div className="bg-[#1a1a1a] border border-[#e63232]/30 px-6 py-5 mb-5">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Your promo code</p>
                <p className="text-3xl font-display font-bold text-[#e63232] tracking-widest">
                  WELCOME10
                </p>
              </div>
              <p className="text-gray-300 text-sm font-light leading-relaxed">
                Show this code at your appointment and save $10. See you soon! ✂
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
