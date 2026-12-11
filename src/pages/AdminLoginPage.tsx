import {
  type FormEvent,
  type KeyboardEvent,
  type ChangeEvent,
  type ClipboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
// import { Link, useSearchParams } from "react-router-dom";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Lock } from "lucide-react";
import { LoginLoader } from "../components/LoginLoader";
import { getJwtAuthIdentity, notifyJwtAuthChanged } from "../lib/jwtAuth";
import "../styles/react-auth.css";
// import loginPageImage from "../assets/images/contact.png";
// import fruzelyLogo from "../assets/logo.png";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

const USER_REGISTER_URL = "/store/register";
// const SELLER_REGISTER_URL = "/register/seller";
// const DELIVERY_REGISTER_URL = "/register/delivery";

const OTP_LENGTH = 6;


// const LOGIN_SIZE_ONLY_STYLES = `
//   /* Only image sizing + text sizing. Existing button/layout CSS remains unchanged. */
//   .login-size-only-page .react-auth-image-container .react-auth-side-image{
//     width:100% !important;
//     max-width:680px !important;
//     height:auto !important;
//     max-height:620px !important;
//     object-fit:contain !important;
//     object-position:center !important;
//   }

//   .login-size-only-page .react-auth-primary-button,
//   .login-size-only-page .react-auth-register-links a,
//   .login-size-only-page .react-auth-text-button{
//     font-size:.92rem !important;
//   }

//   @media(max-width:820px){
//     .login-size-only-page .react-auth-mobile-image{
//       width:100%;
//       max-width:430px !important;
//       margin-left:auto !important;
//       margin-right:auto !important;
//     }

//     .login-size-only-page .react-auth-mobile-image .react-auth-side-image{
//       width:100% !important;
//       max-width:430px !important;
//       height:auto !important;
//       max-height:300px !important;
//       object-fit:contain !important;
//     }

//     .login-size-only-page .react-auth-primary-button,
//     .login-size-only-page .react-auth-register-links a,
//     .login-size-only-page .react-auth-text-button{
//       font-size:.88rem !important;
//     }
//   }

//   @media(max-width:480px){
//     .login-size-only-page .react-auth-mobile-image{
//       max-width:390px !important;
//     }

//     .login-size-only-page .react-auth-mobile-image .react-auth-side-image{
//       max-width:390px !important;
//       max-height:280px !important;
//     }
//   }
// `;

const LOGIN_SIZE_ONLY_STYLES = `
.admin-otp-page {
  min-height: 100vh !important;
  width: 100%;
  background: #fff !important;
  color: #151515 !important;
  padding: 35px 5% !important;
  position: relative;
  overflow: hidden;
  font-family: Arial, Helvetica, sans-serif !important;
  isolation: isolate;
}

.admin-otp-page * {
  box-sizing: border-box;
}

.admin-top-brand {
  display: flex;
  align-items: center;
  gap: 22px;
  max-width: 1450px;
  margin: 0 auto 65px;
  position: relative;
  z-index: 2;
}

.admin-brand-logo {
  font-size: 35px;
  line-height: .9;
  font-weight: 900;
  letter-spacing: -2px;
  color: #111;
}

.admin-brand-logo span {
  display: block;
}

.admin-brand-divider {
  width: 2px;
  height: 60px;
  background: #dedede;
}

.admin-brand-title {
  font-size: 29px;
  font-weight: 700;
  color: #171717;
}

.admin-gold-shape {
  position: absolute;
  width: 290px;
  height: 290px;
  background: linear-gradient(140deg, #dfc69c, #a77d3d);
  transform: rotate(45deg);
  border-radius: 45px;
  opacity: .9;
  z-index: -1;
  pointer-events: none;
}

.admin-gold-top {
  top: -185px;
  right: -100px;
}

.admin-gold-bottom {
  bottom: -210px;
  left: -130px;
}

.admin-login-card {
  width: min(1100px, 96%);
  min-height: 550px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 36% 64%;
  background: rgba(255,255,255,.97);
  border: 1px solid #e9e6e1;
  border-radius: 30px;
  box-shadow: 0 18px 45px rgba(0,0,0,.12);
  position: relative;
  z-index: 1;
  padding: 45px;
}

.admin-illustration {
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 2px solid #e3e0dc;
  padding: 20px;
}

.admin-bag-art {
  width: 100%;
  max-width: 290px;
  height: 290px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #faf7f2;
}

.admin-bag-art svg {
  width: 230px;
  height: 230px;
}

.admin-form-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 0 0 60px;
  min-width: 0;
}

.admin-form-panel h1 {
  font-size: 38px;
  line-height: 1.2;
  margin: 0 0 12px;
  color: #151515;
  font-weight: 750;
}

.admin-form-subtitle {
  font-size: 18px;
  color: #626262;
  line-height: 1.5;
  margin: 0 0 38px;
}

.admin-field {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 25px;
}

.admin-field label {
  font-size: 17px;
  font-weight: 650;
  color: #171717;
}

.admin-field input {
  width: 100%;
  height: 60px;
  padding: 0 20px;
  border: 1px solid #d6d6d6;
  border-radius: 13px;
  background: #fff;
  color: #171717;
  font-size: 17px;
  outline: none;
}

.admin-field input:focus {
  border-color: #b18b50;
  box-shadow: 0 0 0 3px rgba(177,139,80,.12);
}

.admin-otp-primary {
  width: 100%;
  min-height: 62px;
  border: none;
  border-radius: 13px;
  background: linear-gradient(110deg, #b18b50, #c19b5c);
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  transition: .2s ease;
}

.admin-otp-primary:hover {
  filter: brightness(.96);
  transform: translateY(-1px);
}

.admin-otp-primary:disabled {
  opacity: .6;
  cursor: not-allowed;
  transform: none;
}

.admin-otp-info {
  margin-top: 25px;
  text-align: center;
  color: #555;
  font-size: 15px;
  line-height: 1.5;
}

.admin-otp-notice {
  padding: 12px 15px;
  border-radius: 10px;
  margin-bottom: 20px;
  font-size: 14px;
}

.admin-otp-notice.success {
  background: #f3f8f0;
  color: #315b35;
}

.admin-otp-notice.error {
  background: #fff1ef;
  color: #a52a20;
}

.admin-otp-notice.info {
  background: #f5f4f0;
  color: #555;
}

.admin-otp-digits {
  display: flex;
  gap: 12px;
  justify-content: space-between;
  margin: 28px 0;
}

.admin-otp-digits input {
  width: 56px;
  height: 62px;
  border: 1px solid #d8d4ce;
  border-radius: 12px;
  text-align: center;
  font-size: 25px;
  font-weight: 700;
  color: #171717;
  outline: none;
}

.admin-otp-digits input:focus {
  border-color: #b18b50;
  box-shadow: 0 0 0 3px rgba(177,139,80,.12);
}

.admin-otp-actions {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  margin-top: 22px;
}

.admin-otp-text-button {
  border: none;
  background: none;
  color: #9a733b;
  font-weight: 650;
  cursor: pointer;
  font-size: 15px;
}

.admin-otp-text-button:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.admin-otp-attempts {
  display: block;
  color: #777;
  text-align: center;
  margin-bottom: 18px;
}

@media(max-width: 820px) {
  .admin-otp-page {
    padding: 25px 15px !important;
  }

  .admin-top-brand {
    margin-bottom: 35px;
  }

  .admin-brand-logo {
    font-size: 27px;
  }

  .admin-brand-title {
    font-size: 22px;
  }

  .admin-login-card {
    grid-template-columns: 1fr;
    padding: 25px;
    min-height: auto;
  }

  .admin-illustration {
    border-right: none;
    border-bottom: 1px solid #e3e0dc;
    padding: 5px 5px 25px;
  }

  .admin-bag-art {
    height: 170px;
    max-width: 200px;
  }

  .admin-bag-art svg {
    width: 145px;
    height: 145px;
  }

  .admin-form-panel {
    padding: 30px 0 5px;
  }

  .admin-form-panel h1 {
    font-size: 29px;
  }

  .admin-form-subtitle {
    font-size: 15px;
    margin-bottom: 25px;
  }

  .admin-otp-digits {
    gap: 7px;
  }

  .admin-otp-digits input {
    width: 43px;
    height: 53px;
  }
}

@media(max-width: 420px) {
  .admin-login-card {
    padding: 18px;
  }

  .admin-brand-title {
    font-size: 19px;
  }

  .admin-otp-digits input {
    width: 38px;
    height: 48px;
  }
}
`;


interface AuthUser {
  id: string;
  full_name: string;
  email: string;
  role: string;
  status: string;
}

interface PendingOtp {
  masked_email: string;
  expiry_minutes: number;
  remaining_attempts: number;
}

interface AuthSessionPayload {
  success: boolean;
  authenticated: boolean;
  user: AuthUser | null;
  pending_otp: PendingOtp | null;
  csrf_token: string;
  dashboard_url: string;
}

interface AuthApiPayload {
  success: boolean;
  message?: string;
  code?: string;
  authenticated?: boolean;
  user?: AuthUser | null;
  masked_email?: string;
  expiry_minutes?: number;
  max_attempts?: number;
  remaining_attempts?: number;
  restart_required?: boolean;
  csrf_token?: string;
  redirect_url?: string;
  access_token?: string;
  token_type?: string;
  expires_in?: number;
}

type LoginStage = "email" | "otp" | "authenticated";
type NoticeKind = "success" | "error" | "info";
type OtpAnimStatus = "idle" | "success";

interface Notice {
  kind: NoticeKind;
  text: string;
}

function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

async function readJson<T>(response: Response): Promise<T> {
  const payload = (await response.json().catch(() => ({}))) as T;
  return payload;
}

function cleanNextUrl(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/dashboard";
  }
  return value;
}

function normaliseJwtUser(user: { id: string; email: string; full_name?: string; name?: string; role: string; status?: string }): AuthUser {
  return {
    id: user.id,
    email: user.email,
    full_name: user.full_name || user.name || "",
    role: user.role,
    status: user.status || "",
  };
}

function getErrorMessage(payload: AuthApiPayload, fallback: string): string {
  return payload.message?.trim() || fallback;
}

// ---- Animation variants ----

const easeInOut = [0.42, 0, 0.58, 1] as const;
const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

function buildBoxVariants(): Variants {
  return {
    idle: {
      x: 0,
      y: 0,
      scale: 1,
      rotateX: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: easeInOut },
    },
    success: (custom: { index: number }) => {
      const delay = custom.index * 0.07;

      return {
        x: 0,
        y: [0, -9, 12],
        scale: [1, 1.06, 0.84],
        rotateX: [0, 0, 68],
        opacity: [1, 1, 0],
        transition: {
          delay,
          duration: 0.68,
          times: [0, 0.42, 1],
          ease: easeInOut,
        },
      };
    },
  };
}

const containerVariants: Variants = {
  idle: {},
  success: {},
};

const digitTextVariants: Variants = {
  idle: {
    opacity: 1,
    color: "#17221B",
  },
  success: {
    opacity: [1, 1, 0],
    scale: [1, 1, 0.72],
    color: "rgba(23, 34, 27, 0)",
    transition: {
      delay: 0.18,
      duration: 0.42,
      ease: easeOut,
    },
  },
};

const verifiedCardVariants: Variants = {
  idle: {
    opacity: 0,
    scaleX: 0.18,
    scaleY: 0.78,
    x: "-50%",
    y: "-40%",
  },
  success: {
    opacity: 1,
    scaleX: [0.18, 1.06, 1],
    scaleY: [0.78, 1.04, 1],
    x: "-50%",
    y: "-50%",
    transition: {
      delay: 0.72,
      duration: 0.64,
      times: [0, 0.74, 1],
      ease: easeOut,
    },
  },
};

const shieldPathVariants: Variants = {
  idle: {
    pathLength: 0,
    opacity: 0,
  },
  success: {
    pathLength: 1,
    opacity: 1,
    transition: {
      delay: 0.94,
      duration: 0.48,
      ease: easeOut,
    },
  },
};

const verifiedTickVariants: Variants = {
  idle: {
    pathLength: 0,
    opacity: 0,
  },
  success: {
    pathLength: 1,
    opacity: 1,
    transition: {
      delay: 1.12,
      duration: 0.38,
      ease: easeOut,
    },
  },
};

const verifiedSweepVariants: Variants = {
  idle: {
    opacity: 0,
    x: "-160%",
  },
  success: {
    opacity: [0, 0.86, 0],
    x: ["-160%", "160%"],
    transition: { delay: 1.12, duration: 0.72, ease: easeInOut },
  },
};

const VERIFIED_ANIMATION_MS = 3900;

export function AdminLoginPage() {
  const [searchParams] = useSearchParams();
  const otpInputRef = useRef<HTMLInputElement>(null);
  const digitRefs = useRef<Array<HTMLInputElement | null>>(Array(OTP_LENGTH).fill(null));

  const boxVariants = useMemo(() => buildBoxVariants(), []);

  const nextUrl = useMemo(
    () => cleanNextUrl(searchParams.get("next")),
    [searchParams],
  );

  const [stage, setStage] = useState<LoginStage>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [csrfToken, setCsrfToken] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [expiryMinutes, setExpiryMinutes] = useState(0);
  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(null);
  const [dashboardUrl, setDashboardUrl] = useState("/dashboard");
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthUser | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  const [otpAnimStatus, setOtpAnimStatus] = useState<OtpAnimStatus>("idle");
  const [showVerifiedText, setShowVerifiedText] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadSession() {
      setLoading(true);

      try {
        const response = await fetch(apiUrl("/react/api/auth/session"), {
          credentials: "include",
          headers: { Accept: "application/json" },
        });
        const payload = await readJson<AuthSessionPayload>(response);

        if (cancelled) return;

        if (!response.ok || !payload.success) {
          throw new Error("Unable to load login session.");
        }

        setCsrfToken(payload.csrf_token);
        setDashboardUrl(payload.dashboard_url || "/dashboard");

        // Validate JWT cookie against /auth/me, not a cached browser session.
        const identity = await getJwtAuthIdentity();
        if (cancelled) return;
        if (identity.authenticated && identity.user) {
          setAuthenticatedUser(normaliseJwtUser(identity.user));
          setStage("authenticated");
          return;
        }

        if (payload.pending_otp) {
          setMaskedEmail(payload.pending_otp.masked_email);
          setExpiryMinutes(payload.pending_otp.expiry_minutes);
          setRemainingAttempts(payload.pending_otp.remaining_attempts);
          setStage("otp");
        }
      } catch (error) {
        if (!cancelled) {
          setNotice({
            kind: "error",
            text:
              error instanceof Error
                ? error.message
                : "Unable to load login session.",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadSession();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (stage !== "otp") return;

    const focusTimer = window.setTimeout(() => {
      digitRefs.current[0]?.focus();
    }, 80);

    return () => window.clearTimeout(focusTimer);
  }, [stage]);

  useEffect(() => {
    if (otp === "") {
      setOtpAnimStatus("idle");
      setShowVerifiedText(false);
    }
  }, [otp]);

  async function requestOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setNotice({ kind: "error", text: "Enter your registered email address." });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(apiUrl("/react/api/auth/request-otp"), {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
        },
        body: JSON.stringify({
          email: normalizedEmail,
          next: nextUrl,
        }),
      });
      const payload = await readJson<AuthApiPayload>(response);

      if (!response.ok || !payload.success) {
        if (payload.code === "csrf_failed") {
          window.location.reload();
          return;
        }
        throw new Error(getErrorMessage(payload, "Unable to send the OTP."));
      }

      if (payload.authenticated && payload.redirect_url) {
        window.location.assign(nextUrl !== "/dashboard" ? nextUrl : payload.redirect_url);
        return;
      }

      if (payload.csrf_token) setCsrfToken(payload.csrf_token);
      setMaskedEmail(payload.masked_email || normalizedEmail);
      setExpiryMinutes(payload.expiry_minutes || 0);
      setRemainingAttempts(payload.max_attempts ?? null);
      setOtp("");
      setStage("otp");
      setNotice({
        kind: "success",
        text: payload.message || "OTP sent successfully.",
      });
    } catch (error) {
      setNotice({
        kind: "error",
        text: error instanceof Error ? error.message : "Unable to send the OTP.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function verifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    if (!/^\d{6}$/.test(otp)) {
      setNotice({ kind: "error", text: "Enter the complete six-digit OTP." });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(apiUrl("/react/api/auth/verify-otp"), {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
        },
        body: JSON.stringify({ otp }),
      });
      const payload = await readJson<AuthApiPayload>(response);

      if (payload.csrf_token) setCsrfToken(payload.csrf_token);

      if (!response.ok || !payload.success) {
        if (payload.code === "csrf_failed") {
          window.location.reload();
          return;
        }

        if (typeof payload.remaining_attempts === "number") {
          setRemainingAttempts(payload.remaining_attempts);
        }

        if (payload.restart_required) {
          setStage("email");
          setOtp("");
          setMaskedEmail("");
        }

        throw new Error(getErrorMessage(payload, "Unable to verify the OTP."));
      }

      // Login is complete only when FastAPI has issued a JWT *and* the
      // browser can authenticate with the new HttpOnly access cookie.
      if (!payload.access_token || payload.token_type?.toLowerCase() !== "bearer") {
        throw new Error("The server did not issue a JWT. Check that the updated backend is running.");
      }
      const identity = await getJwtAuthIdentity();
      if (!identity.authenticated || !identity.user) {
        throw new Error(
          "JWT login could not be confirmed. Check HTTPS, cookie settings, and the API proxy.",
        );
      }
      notifyJwtAuthChanged();
      setAuthenticatedUser(normaliseJwtUser(identity.user));
      setNotice({
        kind: "success",
        text: payload.message || "Login successful.",
      });

      setOtpAnimStatus("success");
      window.setTimeout(() => setShowVerifiedText(true), 2450);
      window.setTimeout(() => {
        setStage("authenticated");
        window.location.assign(identity.user?.role === "user" && nextUrl !== "/dashboard" ? nextUrl : (payload.redirect_url || nextUrl || dashboardUrl));
      }, VERIFIED_ANIMATION_MS);
    } catch (error) {
      setNotice({
        kind: "error",
        text: error instanceof Error ? error.message : "Unable to verify the OTP.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function resendOtp() {
    setNotice(null);
    setResending(true);

    try {
      const response = await fetch(apiUrl("/react/api/auth/resend-otp"), {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
        },
        body: JSON.stringify({}),
      });
      const payload = await readJson<AuthApiPayload>(response);

      if (payload.csrf_token) setCsrfToken(payload.csrf_token);

      if (!response.ok || !payload.success) {
        if (payload.code === "csrf_failed") {
          window.location.reload();
          return;
        }
        if (payload.restart_required) {
          setStage("email");
          setOtp("");
        }
        throw new Error(getErrorMessage(payload, "Unable to resend the OTP."));
      }

      setMaskedEmail(payload.masked_email || maskedEmail);
      setExpiryMinutes(payload.expiry_minutes || expiryMinutes);
      setOtp("");
      setNotice({
        kind: "success",
        text: payload.message || "A new OTP was sent.",
      });
      digitRefs.current[0]?.focus();
    } catch (error) {
      setNotice({
        kind: "error",
        text: error instanceof Error ? error.message : "Unable to resend the OTP.",
      });
    } finally {
      setResending(false);
    }
  }

  function handleOtpChange(value: string) {
    setOtp(value.replace(/\D/g, "").slice(0, 6));
  }

  function handleOtpKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && otp.length !== 6) {
      event.preventDefault();
      setNotice({ kind: "error", text: "Enter the complete six-digit OTP." });
    }
  }

  function changeEmail() {
    setStage("email");
    setOtp("");
    setMaskedEmail("");
    setRemainingAttempts(null);
    setNotice(null);
  }

  const otpDigits = useMemo(() => {
    const chars = otp.split("");
    while (chars.length < OTP_LENGTH) chars.push("");
    return chars.slice(0, OTP_LENGTH);
  }, [otp]);

  function setDigitAt(index: number, char: string) {
    const chars = otpDigits.slice();
    chars[index] = char;
    handleOtpChange(chars.join(""));
  }

  function handleDigitChange(index: number, e: ChangeEvent<HTMLInputElement>) {
    if (otpAnimStatus !== "idle") return;
    const value = e.target.value;
    const lastChar = value.slice(-1);
    if (lastChar && !/^\d$/.test(lastChar)) return;

    setDigitAt(index, lastChar);
    if (lastChar && index < OTP_LENGTH - 1) {
      digitRefs.current[index + 1]?.focus();
    }
  }

  function handleDigitKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (otpAnimStatus !== "idle") return;

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      digitRefs.current[index - 1]?.focus();
      return;
    }

    if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      e.preventDefault();
      digitRefs.current[index + 1]?.focus();
      return;
    }

    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      e.preventDefault();
      setDigitAt(index - 1, "");
      digitRefs.current[index - 1]?.focus();
      return;
    }

    handleOtpKeyDown(e);
  }

  function handleDigitPaste(e: ClipboardEvent<HTMLDivElement>) {
    if (otpAnimStatus !== "idle") return;
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;
    handleOtpChange(pasted);
    const nextEmptyIndex = pasted.length < OTP_LENGTH ? pasted.length : OTP_LENGTH - 1;
    digitRefs.current[nextEmptyIndex]?.focus();
  }

  if (loading) {
    return <LoginLoader />;
  }

  // return (
  //   <>
  //     <style>{LOGIN_SIZE_ONLY_STYLES}</style>

  //     <main
  //       className="react-auth-shell react-auth-login-page login-size-only-page"
  //       style={{ backgroundColor: "#33371b" }}
  //     >
  //     <div className="react-auth-container">
  //       <div className="react-auth-split-layout">

  //         {/* === LEFT SIDE: FORM === */}
  //         <div className="react-auth-form-column">
  //           <section className="react-auth-card">
  //             {notice && (
  //               <div
  //                 className={`react-auth-notice ${notice.kind}`}
  //                 role={notice.kind === "error" ? "alert" : "status"}
  //               >
  //                 {notice.text}
  //               </div>
  //             )}

  //             {stage === "authenticated" ? (
  //               <div className="react-auth-content">
  //                 <span className="react-auth-eyebrow">Account active</span>
  //                 <h1>You are already logged in</h1>
  //                 <p>
  //                   Continue as <strong>{authenticatedUser?.full_name || "User"}</strong>.
  //                 </p>
  //                 <a className="react-auth-primary-button" href={dashboardUrl}>
  //                   Open Dashboard
  //                 </a>
  //               </div>
  //             ) : stage === "email" ? (
  //               <form className="react-auth-content react-auth-email-content" onSubmit={requestOtp} noValidate>
  //                 <span className="react-auth-eyebrow">Passwordless access</span>

  //                 <img
  //                   src={fruzelyLogo}
  //                   alt="Rudraamshika Online Store logo"
  //                   className="react-auth-logo"
  //                 />

  //                 <div className="react-auth-mobile-image">
  //                   <img
  //                     src={loginPageImage}
  //                     alt="Rudraamshika Online Store"
  //                     className="react-auth-side-image"
  //                   />
  //                 </div>

  //                 <h3>Login with Email OTP</h3>
  //                 <p>
  //                   Enter your registered email address. We will send a six-digit
  //                   login OTP.
  //                 </p>

  //                 <label className="react-auth-field">
  //                   <span>Registered email</span>
  //                   <input
  //                     type="email"
  //                     name="email"
  //                     value={email}
  //                     onChange={(event) => setEmail(event.target.value)}
  //                     required
  //                     autoComplete="email"
  //                     autoFocus
  //                     placeholder="name@example.com"
  //                   />
  //                 </label>

  //                 <button
  //                   className="react-auth-primary-button"
  //                   type="submit"
  //                   disabled={submitting || !csrfToken}
  //                 >
  //                   {submitting ? "Sending OTP…" : "Send Login OTP"}
  //                 </button>

  //                 <div className="react-auth-register-links">
  //                   <Link to={`${USER_REGISTER_URL}?next=${encodeURIComponent(nextUrl)}`}>User registration</Link>
  //                 </div>

  //                 <div className="react-auth-register-links">
  //                   <Link to="/">Back to Home</Link>
  //                 </div>
  //               </form>
  //             ) : (
  //               <form
  //                 className="react-auth-content react-auth-otp-content"
  //                 onSubmit={verifyOtp}
  //                 noValidate
  //               >
  //                 <span className="react-auth-eyebrow">Email verification</span>

  //                 <img
  //                   src={fruzelyLogo}
  //                   alt="Rudraamshika Online Store logo"
  //                   className="react-auth-logo react-auth-otp-logo"
  //                 />

  //                 <AnimatePresence mode="wait">
  //                   <motion.div
  //                     key={showVerifiedText ? "verified" : "unverified"}
  //                     initial={{ opacity: 0, y: 10 }}
  //                     animate={{ opacity: 1, y: 0 }}
  //                     exit={{ opacity: 0, y: -10 }}
  //                     transition={{ duration: 0.3, ease: "easeInOut" }}
  //                   >
  //                     {showVerifiedText ? (
  //                       <>
  //                         <h1>Verified successfully</h1>
  //                         <p>Your email has been verified.</p>
  //                       </>
  //                     ) : (
  //                       <>
  //                         <h1>Enter your six-digit OTP</h1>
  //                         <p>
  //                           The code was sent to <strong>{maskedEmail}</strong>
  //                           {expiryMinutes > 0 ? ` and expires in ${expiryMinutes} minutes.` : "."}
  //                         </p>
  //                       </>
  //                     )}
  //                   </motion.div>
  //                 </AnimatePresence>

  //                 <input
  //                   ref={otpInputRef}
  //                   type="text"
  //                   value={otp}
  //                   readOnly
  //                   aria-hidden="true"
  //                   tabIndex={-1}
  //                   style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
  //                 />

  //                 <motion.div
  //                   className={`otp-anim-inputs ${otpAnimStatus === "success" ? "is-complete" : ""}`}
  //                   onPaste={handleDigitPaste}
  //                   variants={containerVariants}
  //                   initial="idle"
  //                   animate={otpAnimStatus}
  //                 >
  //                   {otpDigits.map((digit, index) => (
  //                     <motion.div
  //                       key={index}
  //                       className="otp-anim-wrapper"
  //                       custom={{ index }}
  //                       variants={boxVariants}
  //                       initial="idle"
  //                       animate={otpAnimStatus}
  //                     >
  //                       <motion.input
  //                         type="text"
  //                         inputMode="numeric"
  //                         autoComplete={index === 0 ? "one-time-code" : "off"}
  //                         maxLength={1}
  //                         ref={(el) => {
  //                           digitRefs.current[index] = el;
  //                         }}
  //                         value={digit}
  //                         onChange={(e) => handleDigitChange(index, e)}
  //                         onKeyDown={(e) => handleDigitKeyDown(index, e)}
  //                         className="otp-anim-input"
  //                         readOnly={otpAnimStatus !== "idle"}
  //                         variants={digitTextVariants}
  //                         initial="idle"
  //                         animate={otpAnimStatus}
  //                         aria-label={`OTP digit ${index + 1}`}
  //                       />
  //                     </motion.div>
  //                   ))}

  //                   <AnimatePresence>
  //                     {otpAnimStatus === "success" && (
  //                       <motion.div
  //                         className="otp-verified-card"
  //                         variants={verifiedCardVariants}
  //                         initial="idle"
  //                         animate="success"
  //                         exit="idle"
  //                         aria-hidden="true"
  //                       >
  //                         <span className="otp-verified-icon">
  //                           <svg viewBox="0 0 24 24" fill="none">
  //                             <motion.path
  //                               d="M12 2.8 19 5.7v5.7c0 4.7-3 8.7-7 9.8-4-1.1-7-5.1-7-9.8V5.7L12 2.8Z"
  //                               stroke="currentColor"
  //                               strokeWidth="1.7"
  //                               strokeLinecap="round"
  //                               strokeLinejoin="round"
  //                               variants={shieldPathVariants}
  //                               initial="idle"
  //                               animate="success"
  //                             />
  //                             <motion.path
  //                               d="m8.2 12.2 2.4 2.4 5.4-5.5"
  //                               stroke="currentColor"
  //                               strokeWidth="2.2"
  //                               strokeLinecap="round"
  //                               strokeLinejoin="round"
  //                               variants={verifiedTickVariants}
  //                               initial="idle"
  //                               animate="success"
  //                             />
  //                           </svg>
  //                         </span>

  //                         <span className="otp-verified-copy">
  //                           <strong>OTP verified</strong>
  //                           <small>Secure login approved</small>
  //                         </span>

  //                         <motion.span
  //                           className="otp-verified-sweep"
  //                           variants={verifiedSweepVariants}
  //                           initial="idle"
  //                           animate="success"
  //                         />
  //                       </motion.div>
  //                     )}
  //                   </AnimatePresence>
  //                 </motion.div>

  //                 {remainingAttempts !== null && otpAnimStatus === "idle" && (
  //                   <small className="react-auth-attempts">
  //                     {remainingAttempts} attempt{remainingAttempts === 1 ? "" : "s"} remaining
  //                   </small>
  //                 )}

  //                 <button
  //                   className="react-auth-primary-button"
  //                   type="submit"
  //                   disabled={submitting || otp.length !== 6 || otpAnimStatus !== "idle"}
  //                 >
  //                   {submitting ? "Verifying…" : "Verify and Login"}
  //                 </button>

  //                 <div className="otp-anim-footer">
  //                   {otpAnimStatus === "idle" && (
  //                     <div className="react-auth-secondary-actions">
  //                       <button
  //                         type="button"
  //                         className="react-auth-text-button"
  //                         onClick={resendOtp}
  //                         disabled={resending}
  //                       >
  //                         {resending ? "Sending…" : "Resend OTP"}
  //                       </button>
  //                       <button
  //                         type="button"
  //                         className="react-auth-text-button"
  //                         onClick={changeEmail}
  //                         disabled={submitting || resending}
  //                       >
  //                         Change email
  //                       </button>
  //                     </div>
  //                   )}

  //                   <AnimatePresence>
  //                     {showVerifiedText && (
  //                       <motion.div
  //                         className="otp-anim-success-text"
  //                         initial={{ opacity: 0, y: 15, scale: 0.9 }}
  //                         animate={{ opacity: 1, y: 0, scale: 1 }}
  //                         transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 20 }}
  //                       >
  //                         Verified & Secured <Lock size={14} strokeWidth={2.5} color="coral" />
  //                       </motion.div>
  //                     )}
  //                   </AnimatePresence>
  //                 </div>
  //               </form>
  //             )}
  //           </section>
  //         </div>

  //         {/* === RIGHT SIDE: IMAGE === */}
  //         <div className="react-auth-image-column">
  //           <div className="react-auth-image-container">
  //             <img
  //               src={loginPageImage}
  //               alt="Rudraamshika Online Store"
  //               className="react-auth-side-image"
  //             />
  //           </div>
  //         </div>

  //       </div>
  //     </div>
  //     </main>
  //   </>
  // );

return (
  <>
    <style>{LOGIN_SIZE_ONLY_STYLES}</style>

    <main className="admin-otp-page">

      <div className="admin-gold-shape admin-gold-top" />
      <div className="admin-gold-shape admin-gold-bottom" />

      {/* HEADER */}
      <header className="admin-top-brand">
        <div className="admin-brand-logo">
          <span>TATA</span>
          <span>CLiQ</span>
        </div>

        <div className="admin-brand-divider" />

        <div className="admin-brand-title">
          Admin Portal
        </div>
      </header>

      {/* LOGIN CARD */}
      <section className="admin-login-card">

        {/* LEFT ILLUSTRATION */}
        <div className="admin-illustration">
          <div className="admin-bag-art">
            <svg viewBox="0 0 220 220" fill="none">
              <path
                d="M57 76h106l10 113H47L57 76Z"
                stroke="#777"
                strokeWidth="2.5"
              />

              <path
                d="M78 77V48a32 32 0 0 1 64 0v29"
                stroke="#333"
                strokeWidth="3"
              />

              <path
                d="M91 77V48a19 19 0 0 1 38 0v29"
                stroke="#333"
                strokeWidth="3"
              />

              <circle
                cx="111"
                cy="128"
                r="24"
                stroke="#B18B50"
                strokeWidth="8"
              />

              <path
                d="m128 145 18 18"
                stroke="#B18B50"
                strokeWidth="8"
                strokeLinecap="round"
              />

              <rect
                x="23"
                y="157"
                width="75"
                height="33"
                rx="2"
                fill="#fff"
                stroke="#999"
                strokeWidth="2"
              />

              <path
                d="M46 157v33"
                stroke="#B18B50"
                strokeWidth="8"
              />

              <path
                d="M23 168h75"
                stroke="#999"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="admin-form-panel">

          {notice && (
            <div
              className={`admin-otp-notice ${notice.kind}`}
              role={notice.kind === "error" ? "alert" : "status"}
            >
              {notice.text}
            </div>
          )}

          {stage === "authenticated" ? (
            <>
              <h1>Welcome to Admin Portal</h1>

              <p className="admin-form-subtitle">
                You are already logged in.
              </p>

              <a
                className="admin-otp-primary"
                href={dashboardUrl}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  padding: "18px"
                }}
              >
                Open Dashboard
              </a>
            </>
          ) : stage === "email" ? (

            <form onSubmit={requestOtp} noValidate>

              <h1>Sign in to Admin Portal</h1>

              <p className="admin-form-subtitle">
                Manage catalog, orders, customers, promotions and more.
              </p>

              <div className="admin-field">
                <label htmlFor="admin-email">
                  Email address
                </label>

                <input
                  id="admin-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your registered admin email"
                  autoComplete="email"
                  autoFocus
                  required
                />
              </div>

              <button
                className="admin-otp-primary"
                type="submit"
                disabled={submitting || !csrfToken}
              >
                {submitting ? "Sending OTP..." : "Send Login OTP"}
              </button>

              <p className="admin-otp-info">
                ⓘ A 6-digit OTP will be sent to your registered email address.
              </p>

            </form>

          ) : (

            <form onSubmit={verifyOtp} noValidate>

              <h1>Verify your email</h1>

              <p className="admin-form-subtitle">
                Enter the six-digit OTP sent to{" "}
                <strong>{maskedEmail}</strong>
                {expiryMinutes > 0
                  ? ` and expires in ${expiryMinutes} minutes.`
                  : "."}
              </p>

              <div
                className="admin-otp-digits"
                onPaste={handleDigitPaste}
              >
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    ref={(element) => {
                      digitRefs.current[index] = element;
                    }}
                    value={digit}
                    onChange={(event) =>
                      handleDigitChange(index, event)
                    }
                    onKeyDown={(event) =>
                      handleDigitKeyDown(index, event)
                    }
                    aria-label={`OTP digit ${index + 1}`}
                  />
                ))}
              </div>

              {remainingAttempts !== null && (
                <small className="admin-otp-attempts">
                  {remainingAttempts} attempt
                  {remainingAttempts === 1 ? "" : "s"} remaining
                </small>
              )}

              <button
                className="admin-otp-primary"
                type="submit"
                disabled={submitting || otp.length !== 6}
              >
                {submitting ? "Verifying..." : "Verify & Sign In"}
              </button>

              <div className="admin-otp-actions">

                <button
                  type="button"
                  className="admin-otp-text-button"
                  onClick={resendOtp}
                  disabled={resending}
                >
                  {resending ? "Sending..." : "Resend OTP"}
                </button>

                <button
                  type="button"
                  className="admin-otp-text-button"
                  onClick={changeEmail}
                  disabled={submitting || resending}
                >
                  Change email
                </button>

              </div>

            </form>
          )}

        </div>
      </section>
    </main>
  </>
);


}
