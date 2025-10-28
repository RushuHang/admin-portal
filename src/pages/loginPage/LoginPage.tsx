import Button from "../../components/Button";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { login } from "../../services/loginApi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "primeicons/primeicons.css";

type FormValues = {
  username: string; // username or email
  password: string;
  remember: boolean;
};

const schema = yup.object({
  username: yup
    .string()
    .required("Username or email is required")
    .test(
      "username-or-email",
      "Enter a valid email or username (min 3 chars)",
      (value) => {
        if (!value) return false;
        const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        return looksLikeEmail || value.trim().length >= 3;
      }
    ),
  password: yup
    .string()
    .required("Password is required")
    .min(5, "Password must be at least 5 characters"),
  remember: yup.boolean().default(false),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    setError,
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    mode: "onTouched", // validate on blur/touch; use "onChange" for live validation
    defaultValues: { username: "", password: "", remember: false },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      // Call the backend login API
      const res = await login({
        username: data.username,
        password: data.password,
      });

      console.log("Login success:", res);

      //Save token securely (temporary localStorage example)
      localStorage.setItem("accessToken", res.accessToken);

      // If backend sends QR string for MFA
      navigate("/qrpage", {
        state: {
          qrString: res.qrstring,
          username: res.username,
          accessToken: res.accessToken,
          password: data.password,
        },
      });
    } catch (err: any) {
      console.error("Login failed:", err);

      // If error is typed as `loginFailedResponse`
      if (err.message) {
        setError("password", { message: err.message });
      } else {
        setError("password", { message: "Login failed. Please try again." });
      }
    }
  };
  return (
    <div
      className="min-h-screen w-full bg-gradient-to-br from-sky-300 via-sky-400 to-cyan-500
"
    >
      {/* Card */}
      <div className=" w-full h-screen max-w-5xl grid grid-cols-1 md:grid-cols-2 shadow-2xl overflow-hidden bg-white/95">
        {/* Left / Welcome */}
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

        {/* Right / Form */}
        <div className="bg-white px-8 py-10 md:px-5">
          <div className="mx-auto w-full max-w-sm">
            <h2 className="text-3xl font-bold text-slate-800">Login</h2>
            <p className="mt-1 text-sm text-slate-500">
              Monitor transactions, review reports, and manage settings
              securely.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
              {/* Username / Email */}
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-slate-700"
                >
                  Username or Email
                </label>
                <input
                  id="username"
                  type="text"
                  autoComplete="username"
                  {...register("username")}
                  className={`mt-1 w-full rounded-md border bg-white px-3 py-2 text-slate-800 placeholder-slate-400 shadow-sm outline-none transition
            ${
              errors.username
                ? "border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
                : "border-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
            }`}
                  placeholder="e.g. admin@sct.com or adminuser"
                />
                {errors.username && (
                  <p className="mt-1 text-sm text-rose-600">
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* Password */}
              {/* Password */}
              <div className="relative">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700"
                >
                  Password
                </label>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  {...register("password")}
                  className={`mt-1 w-full rounded-md border bg-white px-3 py-2 text-slate-800 placeholder-slate-400 shadow-sm outline-none transition
      ${
        errors.password
          ? "border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
          : "border-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
      }`}
                  placeholder="Enter your password"
                />

                {/* PrimeReact Eye Icon */}
                <button
                  aria-label="eye"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-slate-600 hover:text-slate-800"
                >
                  <i
                    className={`pi ${
                      showPassword ? "pi-eye-slash" : "pi-eye"
                    } text-xl`}
                  />
                </button>

                {errors.password && (
                  <p className="mt-1 text-sm text-rose-600">
                    {errors.password.message}
                  </p>
                )}
              </div>
              {/* Remember & Forgot */}
              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-600 select-none">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-sky-500 focus:ring-sky-400"
                    {...register("remember")}
                  />
                  Remember me
                </label>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-slate-700"
                >
                  Forgot your password?
                </a>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full justify-center disabled:opacity-60"
              >
                {isSubmitting ? "Signing in..." : "Log in"}
              </Button>

              {/* Optional global form error slot */}
              {!isValid && (
                <p className="text-xs text-slate-500 mt-2">
                  Fix the highlighted fields to continue.
                </p>
              )}
            </form>

            <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
              <span>
                Need access?{" "}
                <a
                  href="#"
                  className="font-semibold text-sky-600 hover:text-sky-700"
                >
                  Request administrator account
                </a>
              </span>
              <span />
            </div>

            {/* Optional tiny footer for compliance tone */}
            <p className="mt-6 text-xs text-slate-400">
              Authorized use only. Activity may be monitored and audited.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
