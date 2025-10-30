import QrTotp from "./QR";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Button from "../../components/Button";
import LoginSlider from "../../components/LoginSlider";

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
    navigate("/otp", {
      state: { qrString, username, accessToken, password },
    });
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-sky-50 via-white to-cyan-50 relative">
      {/* Left: Slider */}
      <div className="w-full">
        <LoginSlider />
      </div>

      {/* login */}
      <div className="bg-white px-8 flex flex-col items-center justify-center absolute top-[10dvh] right-[5dvw] h-[80dvh] w-[30dvw] shadow-lg rounded-2xl">
        {qrString ? (
          <QrTotp qrString={qrString} />
        ) : (
          <div className="p-6 text-sm text-slate-600">
            No QR data found. Please sign in again.
          </div>
        )}
        <div className="flex justify-center">
          <Button children="Veirfy OTP" className="mt-10" onClick={GotoOTP} />
        </div>
      </div>
    </div>
  );
}
