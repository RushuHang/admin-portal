// src/pages/loginPage/OtpPage2.tsx
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import LoginSlider from "../../components/LoginSlider";
import { userVerify } from "../../services/userVerifyApi";

// Use your typed hooks if you have them
import { useAppDispatch } from "../../app/hooks";
import { loginSuccess } from "../../features/auth/authSlice";

type OtpFormValues = { otp: string };

// Match what you're actually passing through navigate(state)
type NavState = {
  qrstring?: string | null;
  username: string;
  password: string;
  accessToken?: string; // optional: forwarded from previous step
  expiresAt?: string; // optional
  remember?: boolean; // optional: carried from login "remember me"
  from?: { pathname?: string }; // where to return after login
};

// Be tolerant to backend shapes
type UserVerifySuccessResponse = {
  success: boolean;
  data?: {
    accessToken?: string;
    token?: string;
    remember?: boolean;
    username?: string;
    expiresAt?: string;
  };
  accessToken?: string;
  token?: string;
  remember?: boolean;
};

const OTP_LENGTH = 6;

export default function OtpPage2() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    username,
    password,
    accessToken: forwardedToken,
    remember: rememberFromNav,
    from,
  } = (location.state || {}) as NavState;

  const backTo = from?.pathname || "/";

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

  // Properly typed refs; callback returns void
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const joined = cells.join("");
    setValue("otp", joined, { shouldDirty: true, shouldTouch: true });
    trigger("otp");
  }, [cells, setValue, trigger]);

  // Focus first cell on mount (nicer UX)
  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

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
        e.preventDefault();
        return;
      }
      if (idx > 0) {
        const next = [...cells];
        next[idx - 1] = "";
        setCells(next);
        focusCell(idx - 1);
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

  // VERIFY → SAVE TOKEN IN RTK → GO BACK
  const onSubmit = async (data: OtpFormValues) => {
    try {
      const res = (await userVerify({
        username,
        password,
        otp: data.otp,
      })) as UserVerifySuccessResponse;

      // Try common shapes first, then fallback to forwarded token from NavState
      const token =
        res?.data?.accessToken ??
        res?.data?.token ??
        res?.accessToken ??
        res?.token ??
        forwardedToken ??
        null;

      // Prefer API remember, then NavState remember, else false
      const remember = (res?.data?.remember ??
        res?.remember ??
        rememberFromNav ??
        false) as boolean;

      if (res?.success && token) {
        // ✅ Slice expects { token, remember? }
        dispatch(loginSuccess({ token, remember }));
        navigate(backTo, { replace: true });
      } else {
        console.error("Verification succeeded but no token found in response");
        // TODO: show toast/snackbar for missing token
      }
    } catch (err) {
      console.error("OTP verification failed:", err);
      // TODO: show toast/snackbar
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-sky-50 via-white to-cyan-50 relative">
      {/* Left: Slider */}
      <div className="w-full">
        <LoginSlider />
      </div>

      {/* Right: OTP Card */}
      <div className="bg-white px-8 flex items-center absolute top-[10dvh] right-[5dvw] h-[80dvh] w-[30dvw] shadow-lg rounded-2xl">
        <div className="mx-auto">
          <h2 className="text-3xl font-bold text-slate-800">
            OTP Verification
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Enter the 6-digit code generated by your authenticator app after
            scanning the QR code.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
            {/* hidden field that react-hook-form validates */}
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
                    refs.current[idx] = el; // ✅ returns void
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
              <p className="mt-1 text-sm text-rose-600">{errors.otp.message}</p>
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
  );
}
