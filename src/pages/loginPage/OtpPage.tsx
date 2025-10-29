import { useForm } from "react-hook-form";
import Button from "../../components/Button";
import { useLocation, useNavigate } from "react-router-dom";
import { userVerify } from "../../services/userVerifyApi";
import { useEffect, useRef, useState } from "react";

// 👇 NEW: RTK bits
import { useDispatch } from "react-redux";
import { login } from "../../features/auth/authSlice";

type OtpFormValues = { otp: string };
type NavState = {
  qrString?: string;
  username: string;
  password: string;
  accessToken?: string; // optional, if your API already passes it forward
  from?: { pathname?: string }; // optional: where to return after login
};

const OTP_LENGTH = 6;

export default function OtpPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch(); // 👈 NEW

  const { username, password, from } = (location.state || {}) as NavState;
  const backTo = from?.pathname || "/"; // 👈 NEW: return target (fallback "/")

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    setValue,
    trigger,
  } = useForm<OtpFormValues>({
    mode: "onTouched",
    defaultValues: { otp: "" },
  });

  const [cells, setCells] = useState<string[]>(
    Array.from({ length: OTP_LENGTH }, () => "")
  );
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const joined = cells.join("");
    setValue("otp", joined, { shouldDirty: true, shouldTouch: true });
    trigger("otp");
  }, [cells, setValue, trigger]);

  // 🔐 VERIFY → SAVE TOKEN IN RTK → GO BACK
  const onSubmit = async (data: OtpFormValues) => {
    try {
      const res = await userVerify({
        username,
        password,
        otp: data.otp,
      });

      // 👇 Adjust these lines to match your real API shape
      // Try common fields: res.token, res.data.token, res.accessToken, etc.
      const token =
        res?.token ||
        res?.accessToken ||
        res?.data?.token ||
        res?.data?.accessToken;

      if (res?.success && token) {
        // Save token to Redux (this unlocks protected routes)
        dispatch(login(token));

        // Go back to the page user originally wanted
        navigate(backTo, { replace: true });
      } else {
        // Optional: show an error if token missing
        console.error("Verification succeeded but no token found in response");
      }
    } catch (err: any) {
      console.error("OTP verification failed:", err);
      // Optionally surface error to the UI
      // toast.error(err?.message ?? "OTP verification failed");
    }
  };

  const focusCell = (idx: number) => {
    refs.current[idx]?.focus();
    refs.current[idx]?.select?.();
  };

  const handleChange = (idx: number, v: string) => {
    const digit = (v.match(/\d/) || [""])[0];
    const next = [...cells];
    next[idx] = digit;
    setCells(next);
    if (digit && idx < OTP_LENGTH - 1) focusCell(idx + 1);
  };

  const handleKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const key = e.key;
    if (key === "Backspace") {
      if (cells[idx]) {
        const next = [...cells];
        next[idx] = "";
        setCells(next);
        return;
      }
      if (idx > 0) {
        focusCell(idx - 1);
        const next = [...cells];
        next[idx - 1] = "";
        setCells(next);
      }
      e.preventDefault();
      return;
    }
    if (key === "ArrowLeft" && idx > 0) {
      focusCell(idx - 1);
      e.preventDefault();
    }
    if (key === "ArrowRight" && idx < OTP_LENGTH - 1) {
      focusCell(idx + 1);
      e.preventDefault();
    }
  };

  const handlePaste = (
    idx: number,
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text") || "";
    const digits = text.replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!digits) return;

    const next = [...cells];
    for (let i = 0; i < OTP_LENGTH; i++) {
      const t = idx + i;
      if (t >= OTP_LENGTH) break;
      next[t] = digits[i] ?? "";
    }
    setCells(next);
    const last = Math.min(idx + digits.length - 1, OTP_LENGTH - 1);
    focusCell(last);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-sky-300 via-sky-400 to-cyan-500">
      <div className=" w-full h-screen max-w-5xl grid grid-cols-1 md:grid-cols-2 shadow-2xl overflow-hidden bg-white/95">
        {/* left */}
        <div className="relative hidden h-full md:block bg-primary-blue p-5  text-white">
          {/* ... left content unchanged ... */}
          <div className="relative z-10 flex h-full flex-col">
            <div className="text-sm font-semibold tracking-wider uppercase">
              <img
                src="sct-logo.png"
                alt="logo"
                className="w-15 h-10 brightness-0 invert"
              />
            </div>
            <div className="mt-16">
              <h1 className="text-3xl font-bold leading-tight drop-shadow-sm">
                Welcome to SCT Admin Portal
              </h1>
              <p className="mt-4 max-w-md text-white/90">
                Secure access to transaction oversight, operational reports, and
                bank integrations.
              </p>
            </div>
            <p className="mt-auto text-sm text-white/85">
              Please sign in with your administrator credentials.
            </p>
          </div>
        </div>

        {/* right */}
        <div className="bg-white px-8 py-10 md:px-5">
          <div className="mx-auto w-full max-w-sm">
            <h2 className="text-3xl font-bold text-slate-800">
              OTP Verification
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter the 6-digit code generated by your authenticator app after
              scanning the QR code.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
              <input
                type="hidden"
                {...register("otp", {
                  required: "OTP is required",
                  pattern: {
                    value: /^[0-9]{6}$/,
                    message: "OTP must be exactly 6 digits",
                  },
                })}
                readOnly
              />

              <div className="flex items-center justify-between gap-2">
                {cells.map((val, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      refs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    onPaste={(e) => handlePaste(idx, e)}
                    className={`w-12 h-12 text-center text-xl font-semibold rounded-md border bg-white shadow-sm outline-none transition tracking-widest
                      ${
                        errors.otp
                          ? "border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
                          : "border-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                      }`}
                    aria-label={`OTP digit ${idx + 1}`}
                  />
                ))}
              </div>

              {errors.otp && (
                <p className="mt-1 text-sm text-rose-600">
                  {errors.otp.message}
                </p>
              )}

              <Button
                type="submit"
                className="w-full justify-center disabled:opacity-60"
              >
                {isSubmitting ? "Verifying..." : "Verify OTP"}
              </Button>

              {!isValid && (
                <p className="text-xs text-slate-500 mt-2">
                  Fix the highlighted field to continue.
                </p>
              )}
            </form>

            <p className="mt-6 text-xs text-slate-400">
              Authorized use only. Activity may be monitored and audited.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
