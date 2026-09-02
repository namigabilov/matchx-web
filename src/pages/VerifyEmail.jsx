import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { verifyEmail } from "../api/client";

const APP_URL = "https://app.matchx.az";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const id = searchParams.get("id");
  const requestStarted = useRef(false);
  const [status, setStatus] = useState(() =>
    token && id ? { type: "loading" } : { type: "error", text: "Təsdiq keçidi etibarsızdır və ya natamamdır." },
  );

  useEffect(() => {
    if (!token || !id || requestStarted.current) return;

    requestStarted.current = true;

    async function confirmEmail() {
      const result = await verifyEmail({ token, id });

      if (result.success) {
        setStatus({
          type: "success",
          text: result.message || "E-poçt ünvanınız uğurla təsdiqləndi.",
        });
        return;
      }

      setStatus({
        type: "error",
        text: result.message || result.errorMessage || "Təsdiq keçidi etibarsızdır və ya müddəti bitib.",
      });
    }

    confirmEmail().catch(() => {
      setStatus({
        type: "error",
        text: "E-poçtu təsdiqləmək mümkün olmadı. Bir qədər sonra yenidən cəhd edin.",
      });
    });
  }, [token, id]);

  const isLoading = status.type === "loading";
  const isSuccess = status.type === "success";

  return (
    <main className="auth-page">
      <div className="auth-card verify-card" aria-live="polite">
        <div className="auth-brand">
          <div className="brand-mark">M</div>
          <span>MatchX</span>
        </div>

        {isLoading ? (
          <div className="auth-header verify-state">
            <div className="verify-spinner" aria-hidden="true" />
            <h1>E-poçt təsdiqlənir</h1>
            <p>Zəhmət olmasa gözləyin, təsdiq keçidiniz yoxlanılır.</p>
          </div>
        ) : (
          <>
            <div className="auth-header verify-state">
              <div className={isSuccess ? "success-icon" : "error-icon"}>
                {isSuccess ? "✓" : "!"}
              </div>
              <h1>{isSuccess ? "E-poçt təsdiqləndi" : "Təsdiq alınmadı"}</h1>
              <p>{status.text}</p>
            </div>

            <a className="auth-button" href={APP_URL}>
              Tətbiqə keç
            </a>
          </>
        )}

        <div className="auth-footer">
          <span>© {new Date().getFullYear()} MatchX</span>
        </div>
      </div>
    </main>
  );
}
