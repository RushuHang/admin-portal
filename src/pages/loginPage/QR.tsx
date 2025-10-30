// QrTotp.tsx
import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

type Props = {
  // Example from your message:
  // "otpauth://totp/SCT+PSO%3Auser2%40test.sct.com.np?secret=V3FOFFKCEIDNDUIT22TULL3AFKSMIAQS&issuer=SCT+PSO&algorithm=SHA1&digits=6&period=30"
  qrString: string;
  // optional to show masked
  label?: string;
};

export default function QrTotp({
  qrString,
  label = "Scan in your Authenticator",
}: Props) {
  const [error, setError] = useState<string | null>(null);
  const dlRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    // Basic sanity check: must start with otpauth://
    if (!qrString?.startsWith("otpauth://")) {
      setError("Invalid TOTP QR string. It must start with otpauth://");
    } else {
      setError(null);
    }
  }, [qrString]);

  // const downloadPNG = () => {
  //   if (!dlRef.current) return;
  //   // Convert the SVG to PNG for download
  //   const svg = dlRef.current;
  //   const xml = new XMLSerializer().serializeToString(svg);
  //   const svg64 = window.btoa(unescape(encodeURIComponent(xml)));
  //   const image = new Image();
  //   image.onload = () => {
  //     const canvas = document.createElement("canvas");
  //     // match your size
  //     canvas.width = 256;
  //     canvas.height = 256;
  //     const ctx = canvas.getContext("2d");
  //     if (!ctx) return;
  //     ctx.drawImage(image, 0, 0);
  //     const link = document.createElement("a");
  //     link.download = "totp-qr.png";
  //     link.href = canvas.toDataURL("image/png");
  //     link.click();
  //   };
  //   image.src = "data:image/svg+xml;base64," + svg64;
  // };

  if (error) {
    return <div className="p-4 rounded-md bg-red-50 text-red-700">{error}</div>;
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <h3 className="text-lg font-semibold">{label}</h3>

      {/* Render the QR */}
      <div className="p-3 rounded-xl border">
        <QRCodeSVG
          value={qrString}
          size={256}
          includeMargin
          level="M"
          ref={dlRef as any}
        />
      </div>

      {/* <div className="flex items-center gap-8 text-sm">
        <button
          onClick={() => navigator.clipboard.writeText(qrString)}
          className="px-3 py-1.5 rounded-md bg-black text-white"
        >
          Copy otpauth URI
        </button>
        <button onClick={downloadPNG} className="px-3 py-1.5 rounded-md border">
          Download QR (PNG)
        </button>
      </div> */}

      {/* <details className="mt-2 text-xs opacity-80">
        <summary>What happens when I scan?</summary>
        Scanning this QR in an authenticator app adds your TOTP profile. The app
        will display a 6-digit code that changes every 30s. Your server should
        verify those codes during login/2FA.
      </details> */}
    </div>
  );
}
