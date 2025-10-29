import LoginSlider from "../../components/LoginSlider";
import Button from "../../components/Button";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { login } from "../../services/loginApi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "primeicons/primeicons.css";

export default function LoginPage() {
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
      navigate("/qr", {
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
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-sky-50 via-white to-cyan-50 relative">
      {/* Left: Slider */}
      <div className="w-full">
        <LoginSlider />
      </div>

      {/* login */}
      <div className="bg-white px-8 flex items-center absolute top-20 right-15 h-[550px] w-[400px] shadow-lg rounded-2xl">
        <div className="mx-auto">
          <h2 className="text-2xl font-bold text-slate-800">Login</h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor transactions, review reports, and manage settings securely.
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
  );
}
