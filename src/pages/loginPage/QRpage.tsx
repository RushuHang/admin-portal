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
  );
}
