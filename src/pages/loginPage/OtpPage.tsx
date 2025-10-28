import { useForm } from "react-hook-form";
import Button from "../../components/Button";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { userVerify } from "../../services/userVerifyApi";

import { useEffect, useRef, useState } from "react";

type OtpFormValues = { otp: string };
type NavState = {
  qrString?: string;
  username: string;
  password: string;
  accessToken?: string;
};

const OTP_LENGTH = 6;

export default function OtpPage() {
  const location = useLocation();
  const navigate = useNavigate();
  // const [error,setError] = useState();

  const { username, password } = (location.state || {}) as NavState;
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

  // keep RHF's "otp" value in sync with our six boxes
  useEffect(() => {
    const joined = cells.join("");
    setValue("otp", joined, { shouldDirty: true, shouldTouch: true });
    // live-validate as user types/pastes
    trigger("otp");
  }, [cells, setValue, trigger]);

  //API call
  const onSubmit = async (data: OtpFormValues) => {
    try {
      const res = await userVerify({
        username: username,
        password: password,
        otp: data.otp,
      });
      console.log(res);
      if (res.success) {
        navigate("/success");
      }
    } catch (err: any) {
      console.error("Login failed:", err);

      // If error is typed as `loginFailedResponse`
      // if (err.message) {
      //   setError("password", { message: err.message });
      // } else {
      //   setError("password", { message: "Login failed. Please try again." });
      // }
    }
  };

  const focusCell = (idx: number) => {
    refs.current[idx]?.focus();
    refs.current[idx]?.select?.();
  };

  const handleChange = (idx: number, v: string) => {
    // accept only digits, and only first char if multiple typed
    const digit = (v.match(/\d/) || [""])[0];
    const next = [...cells];
    next[idx] = digit;
    setCells(next);

    // move to next if a digit was entered
    if (digit && idx < OTP_LENGTH - 1) focusCell(idx + 1);
  };

  const handleKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const key = e.key;

    if (key === "Backspace") {
      if (cells[idx]) {
        // clear current cell only
        const next = [...cells];
        next[idx] = "";
        setCells(next);
        return;
      }
      // move back if current is empty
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
      const targetIndex = idx + i;
      if (targetIndex >= OTP_LENGTH) break;
      next[targetIndex] = digits[i] ?? "";
    }
    setCells(next);

    // focus last filled or last cell
    const last = Math.min(idx + digits.length - 1, OTP_LENGTH - 1);
    focusCell(last);
  };

  return (
    <div
      className="min-h-screen w-full bg-gradient-to-br from-sky-300 via-sky-400 to-cyan-500
"
    >
      <div className=" w-full h-screen max-w-5xl grid grid-cols-1 md:grid-cols-2 shadow-2xl overflow-hidden bg-white/95">
        {/* left */}
        <div className="relative hidden h-full md:block bg-primary-blue p-5  text-white">
          {/* Decorative waves */}
          <div className="pointer-events-none absolute inset-0">
            <svg
              className="absolute -bottom-10 left-0 w-[130%] opacity-30"
              viewBox="0 0 1440 320"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="currentColor"
                d="M0,224L60,229.3C120,235,240,245,360,218.7C480,192,600,128,720,112C840,96,960,128,1080,154.7C1200,181,1320,203,1380,213.3L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
              />
            </svg>
            <svg
              className="absolute -bottom-8 left-0 w-[130%] opacity-50"
              viewBox="0 0 1440 320"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="currentColor"
                d="M0,288L48,261.3C96,235,192,181,288,165.3C384,149,480,171,576,181.3C672,192,768,192,864,176C960,160,1056,128,1152,138.7C1248,149,1344,203,1392,229.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              />
            </svg>
          </div>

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
              {/* Hidden input registered to RHF for validation */}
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

              {/* 6 OTP boxes */}
              <div className="flex items-center justify-between gap-2">
                {cells.map((val, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      refs.current[idx] = el;
                    }} // return void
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
