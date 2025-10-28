import QrTotp from "./QR";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Button from "../../components/Button";

export type NavState = {
  qrString?: string;
  username?: string;
  accessToken?: string;
  password?: string;
};

export default function QrPage() {
  const { state } = useLocation() as { state?: NavState };
  const navigate = useNavigate();
  const qrString = state?.qrString ?? "";
  const username = state?.username ?? "";
  const accessToken = state?.accessToken ?? "";
  const password = state?.password ?? "";

  useEffect(() => {
    if (!qrString) {
      navigate("/", { replace: true });
    }
  }, [qrString, navigate]);

  const GotoOTP = () => {
    navigate("/otpPage", {
      state: { qrString, username, accessToken, password },
    });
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

        {/* right*/}

        <div className="flex justify-center items-center flex-col w-full h-screen max-w-full shadow-2xl overflow-hidden bg-white/95">
          {qrString ? (
            <QrTotp qrString={qrString} />
          ) : (
            <div className="p-6 text-sm text-slate-600">
              No QR data found. Please sign in again.
            </div>
          )}
          <Button children="Veirfy OTP" className="mt-10" onClick={GotoOTP} />
        </div>
      </div>
    </div>
  );
}
