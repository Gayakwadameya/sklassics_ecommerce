import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import "../styles/react-auth.css";
import loginPageImage from "../assets/images/contact.png";
import fruzelyLogo from "../assets/logo.png";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const LOGIN_URL = import.meta.env.VITE_LOGIN_URL || "/react/login";


const USER_REGISTRATION_PAGE_STYLES = `
  @media(min-width:761px){
    .user-register-page .react-auth-form-column{
      display:flex;
      align-items:center;
      justify-content:center;
      padding-left:clamp(24px,3vw,44px) !important;
      padding-right:clamp(24px,3vw,44px) !important;
      box-sizing:border-box;
    }

    .user-register-page .react-auth-card{
      width:100%;
      max-width:660px;
      margin-left:auto !important;
      margin-right:auto !important;
      padding:clamp(28px,3.2vw,44px) !important;
      box-sizing:border-box;
    }
  }

  .user-register-page .user-register-form,
  .user-register-page .user-register-complete{
    width:100%;
    max-width:520px;
    margin:0 auto;
  }

  .user-register-page .user-register-form{
    width:100% !important;
    max-width:520px !important;
    margin-left:auto !important;
    margin-right:auto !important;
    padding:0 !important;
    display:flex;
    flex-direction:column;
    gap:18px;
    box-sizing:border-box;
  }

  .user-register-page .user-register-form > h1,
  .user-register-page .user-register-form > .react-auth-eyebrow{
    width:100% !important;
    max-width:none !important;
    margin-left:0 !important;
    margin-right:0 !important;
    padding-left:0 !important;
    padding-right:0 !important;
    box-sizing:border-box;
    text-align:left;
  }

  .user-register-page .react-auth-field{
    width:100%;
    max-width:none;
    margin:0;
    display:flex;
    flex-direction:column;
    gap:7px;
  }

  .user-register-page .react-auth-field input,
  .user-register-page .react-auth-field textarea{
    width:100%;
    max-width:520px;
    box-sizing:border-box;
    border-radius:13px !important;
    border:1px solid rgba(216,221,197,.95) !important;
    background:#ffffff !important;
    color:#242815 !important;
    font:inherit;
    box-shadow:none !important;
    transition:
      border-color .18s ease,
      box-shadow .18s ease,
      transform .18s ease;
  }

  .user-register-page .react-auth-field input{
    min-height:46px;
    height:46px;
    padding:10px 13px !important;
  }

  .user-register-page .react-auth-field textarea{
    min-height:105px;
    padding:11px 13px !important;
    resize:vertical;
  }

  .user-register-page .react-auth-field input:focus,
  .user-register-page .react-auth-field textarea:focus{
    outline:none;
    border-color:#d6df45 !important;
    box-shadow:0 0 0 3px rgba(214,223,69,.13) !important;
  }

  .user-register-page .user-register-button,
  .user-register-page .user-register-link-button{
    width:100%;
    max-width:none;
    min-height:46px;
    margin:0;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    gap:8px;
    padding:10px 16px;
    border:1px solid #d6df45 !important;
    border-radius:14px !important;
    background:rgba(214,223,69,.13) !important;
    color:#ffffff !important;
    font:inherit;
    font-size:.9rem;
    font-weight:800;
    line-height:1.2;
    text-align:center;
    text-decoration:none;
    box-shadow:none !important;
    cursor:pointer;
    transition:
      background-color .2s ease,
      border-color .2s ease,
      color .2s ease,
      transform .2s ease;
  }

  .user-register-page .user-register-button:hover:not(:disabled),
  .user-register-page .user-register-link-button:hover{
    border-color:#eef08a !important;
    background:#4a5225 !important;
    color:#ffffff !important;
    transform:translateY(-1px);
  }

  .user-register-page .user-register-button:focus-visible,
  .user-register-page .user-register-link-button:focus-visible{
    outline:3px solid rgba(214,223,69,.22);
    outline-offset:2px;
  }

  .user-register-page .user-register-button:disabled{
    cursor:not-allowed;
    opacity:.55;
  }

  .user-register-page .user-register-actions{
    width:100%;
    max-width:none;
    margin:2px 0 0;
    display:flex;
    flex-direction:column;
    gap:14px;
  }

  .user-register-page .user-register-secondary-actions{
    width:100%;
    max-width:none;
    margin:2px 0 0;
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:12px;
  }

  .user-register-page .user-register-secondary-actions .user-register-button{
    width:100%;
    min-width:0;
  }

  .user-register-page .react-auth-attempts{
    width:100%;
    max-width:520px;
    margin:-5px auto 0;
  }

  .user-register-page .user-register-complete{
    display:flex;
    flex-direction:column;
    gap:18px;
  }

  .user-register-page .user-register-complete > *{
    width:100%;
    max-width:520px;
    margin-left:auto;
    margin-right:auto;
  }

  .user-register-page .react-auth-mobile-image{
    margin-bottom:2px;
  }

  @media(max-width:600px){
    .user-register-page .user-register-form,
    .user-register-page .user-register-complete{
      max-width:100%;
    }

    .user-register-page .react-auth-field,
    .user-register-page .user-register-button,
    .user-register-page .user-register-link-button,
    .user-register-page .user-register-actions,
    .user-register-page .user-register-secondary-actions,
    .user-register-page .react-auth-attempts,
    .user-register-page .user-register-form > h1,
    .user-register-page .user-register-form > .react-auth-eyebrow{
      max-width:100%;
    }

    .user-register-page .user-register-secondary-actions{
      grid-template-columns:1fr;
    }
  }

  /* Mobile refinement for User Registration only */
  @media(max-width:760px){
    .user-register-page .react-auth-split-layout{
      width:100%;
      display:block !important;
      min-height:100dvh;
    }

    .user-register-page .react-auth-image-column{
      display:none !important;
    }

    .user-register-page .user-register-form,
    .user-register-page .user-register-complete{
      width:100% !important;
      max-width:none !important;
      margin:0 !important;
      padding:0 !important;
      gap:15px;
    }

    .user-register-page .react-auth-eyebrow{
      width:100% !important;
      margin:0 !important;
      padding:0 !important;
      font-size:.72rem !important;
      letter-spacing:.08em !important;
      text-align:left !important;
    }

    .user-register-page .react-auth-mobile-image{
      width:100%;
      max-width:none;
      margin:2px auto 10px !important;
      display:block !important;
      overflow:hidden;
      border-radius:16px;
    }

    .user-register-page .react-auth-mobile-image .react-auth-side-image{
      width:100%;
      height:auto;
      max-height:310px;
      display:block;
      object-fit:contain;
      object-position:center;
    }

    .user-register-page .react-auth-field{
      width:100%;
      max-width:none;
      margin:0;
      gap:6px;
    }

    .user-register-page .react-auth-field > span{
      font-size:.86rem;
      line-height:1.2;
    }

    .user-register-page .react-auth-field input{
      width:100%;
      max-width:none;
      height:44px;
      min-height:44px;
      padding:9px 12px !important;
      border-radius:12px !important;
      font-size:.94rem !important;
    }

    .user-register-page .react-auth-field textarea{
      width:100%;
      max-width:none;
      min-height:92px;
      padding:10px 12px !important;
      border-radius:12px !important;
      font-size:.94rem !important;
    }

    .user-register-page .user-register-button,
    .user-register-page .user-register-link-button{
      width:100%;
      max-width:none;
      min-height:44px;
      padding:10px 13px;
      border-radius:12px !important;
      font-size:.86rem;
    }

    .user-register-page .user-register-actions{
      width:100%;
      max-width:none;
      gap:11px;
      margin-top:1px;
    }

    .user-register-page .user-register-secondary-actions{
      width:100%;
      max-width:none;
      grid-template-columns:1fr;
      gap:10px;
    }

    .user-register-page .react-auth-otp-field input{
      font-size:1.05rem !important;
      letter-spacing:.2em;
      text-align:center;
    }

    .user-register-page .react-auth-attempts{
      width:100%;
      max-width:none;
      margin:-3px 0 0;
      font-size:.76rem;
    }

    .user-register-page .react-auth-notice{
      width:100%;
      box-sizing:border-box;
      margin-bottom:12px;
      font-size:.82rem;
      line-height:1.4;
    }
  }

  @media(max-width:420px){
    .user-register-page .user-register-form{
      gap:13px;
    }

    .user-register-page .react-auth-mobile-image{
      width:100%;
      max-width:none;
      margin-left:auto !important;
      margin-right:auto !important;
    }

    .user-register-page .react-auth-mobile-image .react-auth-side-image{
      max-height:280px;
    }

    .user-register-page .react-auth-field input{
      height:42px;
      min-height:42px;
      font-size:.9rem !important;
    }

    .user-register-page .react-auth-field textarea{
      min-height:84px;
      font-size:.9rem !important;
    }

    .user-register-page .user-register-button,
    .user-register-page .user-register-link-button{
      min-height:42px;
      font-size:.83rem;
    }
  }

`;


interface PendingOtp {
  masked_email: string;
  expiry_minutes: number;
  remaining_attempts: number;
  expired?: boolean;
}

interface RegistrationSessionPayload {
  success: boolean;
  authenticated: boolean;
  csrf_token: string;
  pending_otp: PendingOtp | null;
  login_url?: string;
}

interface RegistrationApiPayload {
  success: boolean;
  authenticated?: boolean;
  message?: string;
  code?: string;
  errors?: string[];
  masked_email?: string;
  expiry_minutes?: number;
  max_attempts?: number;
  remaining_attempts?: number;
  restart_required?: boolean;
  csrf_token?: string;
  redirect_url?: string;
  status?: string;
}

type RegistrationStage = "form" | "otp";
type NoticeKind = "success" | "error" | "info";

interface Notice {
  kind: NoticeKind;
  text: string;
}

interface UserRegistrationForm {
  full_name: string;
  email: string;
  phone: string;
  address: string;
}

const INITIAL_FORM: UserRegistrationForm = {
  full_name: "",
  email: "",
  phone: "",
  address: "",
};

function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

async function readJson<T>(response: Response): Promise<T> {
  return (await response.json().catch(() => ({}))) as T;
}

function apiMessage(payload: RegistrationApiPayload, fallback: string): string {
  return payload.message?.trim() || fallback;
}

export function UserRegistrationPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestedNext = searchParams.get("next") || "";
  const nextUrl = requestedNext.startsWith("/") && !requestedNext.startsWith("//") && !requestedNext.startsWith("/\\") ? requestedNext : "/dashboard";
  const otpInputRef = useRef<HTMLInputElement>(null);

  const [stage, setStage] = useState<RegistrationStage>("form");
  const [form, setForm] = useState<UserRegistrationForm>(INITIAL_FORM);
  const [otp, setOtp] = useState("");
  const [csrfToken, setCsrfToken] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [expiryMinutes, setExpiryMinutes] = useState(0);
  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadRegistrationSession() {
      try {
        const response = await fetch(apiUrl("/react/api/register/user/session"), {
          credentials: "include",
          headers: { Accept: "application/json" },
        });
        const payload = await readJson<RegistrationSessionPayload>(response);

        if (cancelled) return;

        if (!response.ok || !payload.success) {
          throw new Error("Unable to load the registration session.");
        }

        setCsrfToken(payload.csrf_token);

        if (payload.authenticated) {
          navigate(nextUrl, { replace: true });
          return;
        }

        if (payload.pending_otp) {
          setMaskedEmail(payload.pending_otp.masked_email);
          setExpiryMinutes(payload.pending_otp.expiry_minutes);
          setRemainingAttempts(payload.pending_otp.remaining_attempts);
          setStage("otp");

          if (payload.pending_otp.expired) {
            setNotice({
              kind: "info",
              text: "The previous OTP expired. Use Resend OTP to continue.",
            });
          }
        }
      } catch (error) {
        if (!cancelled) {
          setNotice({
            kind: "error",
            text:
              error instanceof Error
                ? error.message
                : "Unable to load the registration session.",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadRegistrationSession();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  useEffect(() => {
    if (stage === "otp") {
      window.setTimeout(() => otpInputRef.current?.focus(), 50);
    }
  }, [stage]);

  function updateField<K extends keyof UserRegistrationForm>(
    key: K,
    value: UserRegistrationForm[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function requestRegistrationOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    if (!form.full_name.trim()) {
      setNotice({ kind: "error", text: "Enter your full name." });
      return;
    }
    if (!form.email.trim()) {
      setNotice({ kind: "error", text: "Enter your email address." });
      return;
    }
    if (!form.phone.trim()) {
      setNotice({ kind: "error", text: "Enter your contact number." });
      return;
    }
    if (!form.address.trim()) {
      setNotice({ kind: "error", text: "Enter your delivery address." });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        apiUrl("/react/api/register/user/request-otp"),
        {
          method: "POST",
          credentials: "include",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfToken,
          },
          body: JSON.stringify({
            full_name: form.full_name.trim(),
            email: form.email.trim().toLowerCase(),
            phone: form.phone.trim(),
            address: form.address.trim(),
          }),
        },
      );
      const payload = await readJson<RegistrationApiPayload>(response);

      if (payload.csrf_token) setCsrfToken(payload.csrf_token);

      if (!response.ok || !payload.success) {
        if (payload.code === "csrf_failed") {
          window.location.reload();
          return;
        }
        if (payload.redirect_url) {
          if (
            payload.redirect_url.startsWith("/") &&
            !payload.redirect_url.startsWith("//")
          ) {
            navigate(payload.redirect_url, { replace: true });
          } else {
            window.location.assign(payload.redirect_url);
          }
          return;
        }
        throw new Error(apiMessage(payload, "Unable to send the registration OTP."));
      }

      setMaskedEmail(payload.masked_email || form.email.trim().toLowerCase());
      setExpiryMinutes(payload.expiry_minutes || 0);
      setRemainingAttempts(payload.max_attempts ?? null);
      setOtp("");
      setStage("otp");
      setNotice({
        kind: "success",
        text: payload.message || "Registration OTP sent successfully.",
      });
    } catch (error) {
      setNotice({
        kind: "error",
        text:
          error instanceof Error
            ? error.message
            : "Unable to send the registration OTP.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function verifyRegistrationOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    if (!/^\d{6}$/.test(otp)) {
      setNotice({ kind: "error", text: "Enter the complete six-digit OTP." });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        apiUrl("/react/api/register/user/verify-otp"),
        {
          method: "POST",
          credentials: "include",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfToken,
          },
          body: JSON.stringify({ otp }),
        },
      );
      const payload = await readJson<RegistrationApiPayload>(response);

      if (payload.csrf_token) setCsrfToken(payload.csrf_token);
      if (typeof payload.remaining_attempts === "number") {
        setRemainingAttempts(payload.remaining_attempts);
      }

      if (!response.ok || !payload.success) {
        if (payload.code === "csrf_failed") {
          window.location.reload();
          return;
        }
        if (payload.restart_required) {
          setStage("form");
          setOtp("");
        }
        throw new Error(apiMessage(payload, "Unable to verify the OTP."));
      }

      if (!payload.authenticated) {
        throw new Error(
          "Registration was verified, but the login session was not created. Please try again.",
        );
      }

      // The register API now creates the authenticated session immediately.
      // Use a full navigation so app-level auth/session state is refreshed cleanly.
      const redirectUrl = nextUrl !== "/dashboard" ? nextUrl : (payload.redirect_url || "/dashboard");
      if (redirectUrl.startsWith("/") && !redirectUrl.startsWith("//")) {
        window.location.assign(redirectUrl);
      } else {
        window.location.assign("/dashboard");
      }
      return;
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
      const response = await fetch(
        apiUrl("/react/api/register/user/resend-otp"),
        {
          method: "POST",
          credentials: "include",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfToken,
          },
          body: JSON.stringify({}),
        },
      );
      const payload = await readJson<RegistrationApiPayload>(response);

      if (!response.ok || !payload.success) {
        if (payload.code === "csrf_failed") {
          window.location.reload();
          return;
        }
        if (payload.restart_required) {
          setStage("form");
          setOtp("");
        }
        throw new Error(apiMessage(payload, "Unable to resend the OTP."));
      }

      setMaskedEmail(payload.masked_email || maskedEmail);
      setExpiryMinutes(payload.expiry_minutes || expiryMinutes);
      setRemainingAttempts(payload.max_attempts ?? null);
      setOtp("");
      setNotice({
        kind: "success",
        text: payload.message || "A new registration OTP was sent.",
      });
      otpInputRef.current?.focus();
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

  function editDetails() {
    setStage("form");
    setOtp("");
    setNotice(null);
  }

  if (loading) {
    return (
      <main className="react-auth-shell">
        <section className="react-auth-card" aria-busy="true">
          <div className="react-auth-loader" />
          <p className="react-auth-loading-text">Loading user registration…</p>
        </section>
      </main>
    );
  }

  return (
    // <main className="react-auth-shell">
    //   <div className="react-auth-container">
    //   <section className="react-auth-card">
    //     {notice && (
    //       <div
    //         className={`react-auth-notice ${notice.kind}`}
    //         role={notice.kind === "error" ? "alert" : "status"}
    //       >
    //         {notice.text}
    //       </div>
    //     )}

    //     {stage === "form" ? (
    //       <form
    //         className="react-auth-content"
    //         onSubmit={requestRegistrationOtp}
    //         noValidate
    //       >
    //         <span className="react-auth-eyebrow">Customer account</span>
    //         <h1>User Registration</h1>
    //         <p>
    //           Enter your account details. We will verify your email using a
    //           six-digit registration OTP before activating the account.
    //         </p>

    //         <label className="react-auth-field">
    //           <span>Full name</span>
    //           <input
    //             type="text"
    //             value={form.full_name}
    //             onChange={(event) => updateField("full_name", event.target.value)}
    //             autoComplete="name"
    //             required
    //             autoFocus
    //           />
    //         </label>

    //         <label className="react-auth-field">
    //           <span>Email address</span>
    //           <input
    //             type="email"
    //             value={form.email}
    //             onChange={(event) => updateField("email", event.target.value)}
    //             autoComplete="email"
    //             required
    //             placeholder="name@example.com"
    //           />
    //         </label>

    //         <label className="react-auth-field">
    //           <span>Contact number</span>
    //           <input
    //             type="tel"
    //             value={form.phone}
    //             onChange={(event) => updateField("phone", event.target.value)}
    //             autoComplete="tel"
    //             inputMode="tel"
    //             required
    //           />
    //         </label>

    //         <label className="react-auth-field">
    //           <span>Delivery address</span>
    //           <textarea
    //             value={form.address}
    //             onChange={(event) => updateField("address", event.target.value)}
    //             autoComplete="street-address"
    //             rows={4}
    //             required
    //           />
    //         </label>

    //         <button
    //           className="react-auth-primary-button"
    //           type="submit"
    //           disabled={submitting || !csrfToken}
    //         >
    //           {submitting ? "Sending OTP…" : "Continue with Email OTP"}
    //         </button>

    //         <div className="react-auth-register-links">
    //           <Link to={`${LOGIN_URL}?next=${encodeURIComponent(nextUrl)}`}>Already registered? Login</Link>
    //           <Link to="/register/seller">Seller registration</Link>
    //           <Link to="/register/delivery">Delivery registration</Link>
    //         </div>
    //       </form>
    //     ) : stage === "otp" ? (
    //       <form
    //         className="react-auth-content"
    //         onSubmit={verifyRegistrationOtp}
    //         noValidate
    //       >
    //         <span className="react-auth-eyebrow">Email verification</span>
    //         <h1>Verify User Registration</h1>
    //         <p>
    //           Enter the code sent to <strong>{maskedEmail}</strong>
    //           {expiryMinutes > 0
    //             ? ` within ${expiryMinutes} minutes.`
    //             : "."}
    //         </p>

    //         <label className="react-auth-field react-auth-otp-field">
    //           <span>Registration OTP</span>
    //           <input
    //             ref={otpInputRef}
    //             type="text"
    //             value={otp}
    //             onChange={(event) => handleOtpChange(event.target.value)}
    //             onKeyDown={handleOtpKeyDown}
    //             inputMode="numeric"
    //             pattern="[0-9]*"
    //             maxLength={6}
    //             autoComplete="one-time-code"
    //             placeholder="000000"
    //             aria-label="Six-digit user registration OTP"
    //           />
    //         </label>

    //         {remainingAttempts !== null && (
    //           <small className="react-auth-attempts">
    //             {remainingAttempts} attempt
    //             {remainingAttempts === 1 ? "" : "s"} remaining
    //           </small>
    //         )}

    //         <button
    //           className="react-auth-primary-button"
    //           type="submit"
    //           disabled={submitting || otp.length !== 6}
    //         >
    //           {submitting ? "Verifying…" : "Verify & Continue"}
    //         </button>

    //         <div className="react-auth-secondary-actions">
    //           <button
    //             type="button"
    //             className="react-auth-text-button"
    //             onClick={resendOtp}
    //             disabled={resending}
    //           >
    //             {resending ? "Sending…" : "Resend OTP"}
    //           </button>
    //           <button
    //             type="button"
    //             className="react-auth-text-button"
    //             onClick={editDetails}
    //             disabled={submitting || resending}
    //           >
    //             Edit details
    //           </button>
    //         </div>
    //       </form>
    //     ) : (
    //       <div className="react-auth-content">
    //         <span className="react-auth-eyebrow">Account activated</span>
    //         <h1>User Registration Completed</h1>
    //         <p>
    //           Your email is verified and your user account is active. Continue
    //           to login using your email OTP.
    //         </p>
    //         <a className="react-auth-primary-button" href={loginUrl}>
    //           Continue to Login
    //         </a>
    //       </div>
    //     )}
    //   </section>
    //   </div>
    // </main>

    <>
      <style>{USER_REGISTRATION_PAGE_STYLES}</style>

      <main
        className="react-auth-shell react-auth-login-page user-register-page"
        style={{ backgroundColor: "#33371b" }}
      >
      <div className="react-auth-container">

        <div className="react-auth-split-layout">

          {/* LEFT SIDE: REGISTRATION IMAGE */}
          <div className="react-auth-image-column">
            <div className="react-auth-image-container">
              <img
                src={loginPageImage}
                alt="Rudraamshika online store"
                className="react-auth-side-image"
              />
            </div>
          </div>

          {/* RIGHT SIDE: FORM */}
          <div className="react-auth-form-column">

            <section className="react-auth-card">

              {notice && (
                <div
                  className={`react-auth-notice ${notice.kind}`}
                  role={notice.kind === "error" ? "alert" : "status"}
                >
                  {notice.text}
                </div>
              )}

              {stage === "form" ? (
                <form
                  className="react-auth-content user-register-form"
                  onSubmit={requestRegistrationOtp}
                  noValidate
                >
                  <span className="react-auth-eyebrow">
                    User Registration Form
                  </span>

                  <img
                    src={fruzelyLogo}
                    alt="Rudraamshika logo"
                    className="react-auth-logo"
                  />

                  <div className="react-auth-mobile-image">
                    <img
                      src={loginPageImage}
                      alt="Rudraamshika online store"
                      className="react-auth-side-image"
                    />
                  </div>

                  <label className="react-auth-field">
                    <span>Full name</span>
                    <input
                      type="text"
                      value={form.full_name}
                      onChange={(e) =>
                        updateField("full_name", e.target.value)
                      }
                      autoComplete="name"
                      required
                      autoFocus
                    />
                  </label>

                  <label className="react-auth-field">
                    <span>Email address</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        updateField("email", e.target.value)
                      }
                      autoComplete="email"
                      placeholder="name@example.com"
                      required
                    />
                  </label>

                  <label className="react-auth-field">
                    <span>Contact number</span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        updateField("phone", e.target.value)
                      }
                      autoComplete="tel"
                      required
                    />
                  </label>

                  <label className="react-auth-field">
                    <span>Delivery address</span>
                    <textarea
                      rows={4}
                      value={form.address}
                      onChange={(e) =>
                        updateField("address", e.target.value)
                      }
                      required
                    />
                  </label>

                  <button
                    className="user-register-button"
                    type="submit"
                    disabled={submitting || !csrfToken}
                  >
                    {submitting
                      ? "Sending OTP..."
                      : "Continue with Email OTP"}
                  </button>

                  <div className="user-register-actions">
                    <Link
                      className="user-register-link-button"
                      to={`${LOGIN_URL}?next=${encodeURIComponent(nextUrl)}`}
                    >
                      Already registered? Login
                    </Link>

                    <Link
                      className="user-register-link-button"
                      to="/"
                    >
                      Back to Home
                    </Link>
                  </div>
                </form>
              ) : stage === "otp" ? (
                <form
                  className="react-auth-content user-register-form"
                  onSubmit={verifyRegistrationOtp}
                  noValidate
                >
                  <span className="react-auth-eyebrow">Email verification</span>

                  <img
                    src={fruzelyLogo}
                    alt="Rudraamshika logo"
                    className="react-auth-logo react-auth-otp-logo"
                  />

                  <h1>Verify User Registration</h1>
                  <p>
                    Enter the code sent to <strong>{maskedEmail}</strong>
                    {expiryMinutes > 0
                      ? ` within ${expiryMinutes} minutes.`
                      : "."}
                  </p>

                  <label className="react-auth-field react-auth-otp-field">
                    <span>Registration OTP</span>
                    <input
                      ref={otpInputRef}
                      type="text"
                      value={otp}
                      onChange={(event) => handleOtpChange(event.target.value)}
                      onKeyDown={handleOtpKeyDown}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={6}
                      autoComplete="one-time-code"
                      placeholder="000000"
                      aria-label="Six-digit user registration OTP"
                    />
                  </label>

                  {remainingAttempts !== null && (
                    <small className="react-auth-attempts">
                      {remainingAttempts} attempt
                      {remainingAttempts === 1 ? "" : "s"} remaining
                    </small>
                  )}

                  <button
                    className="user-register-button"
                    type="submit"
                    disabled={submitting || otp.length !== 6}
                  >
                    {submitting ? "Verifying…" : "Verify & Continue"}
                  </button>

                  <div className="user-register-secondary-actions">
                    <button
                      type="button"
                      className="user-register-button"
                      onClick={resendOtp}
                      disabled={resending}
                    >
                      {resending ? "Sending…" : "Resend OTP"}
                    </button>

                    <button
                      type="button"
                      className="user-register-button"
                      onClick={editDetails}
                      disabled={submitting || resending}
                    >
                      Edit details
                    </button>
                  </div>
                </form>
              ) : null}

            </section>

          </div>

        </div>

        </div>
      </main>
    </>
  );
}

export default UserRegistrationPage;
