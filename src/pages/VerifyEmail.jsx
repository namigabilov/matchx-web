import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { verifyEmail } from "../api/client";

const APP_URL = "https://app.matchx.az";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const id = searchParams.get("id");
  const [status, setStatus] = useState(() =>
    token && id ? { type: "ready" } : { type: "error", text: "Təsdiq keçidi etibarsızdır və ya natamamdır." },
  );
  const [policiesAccepted, setPoliciesAccepted] = useState(false);

  async function confirmEmail(event) {
    event.preventDefault();
    if (!policiesAccepted || status.type === "loading") return;

    setStatus({ type: "loading" });

    try {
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
    } catch {
      setStatus({
        type: "error",
        text: "E-poçtu təsdiqləmək mümkün olmadı. Bir qədər sonra yenidən cəhd edin.",
      });
    }
  }

  const isLoading = status.type === "loading";
  const isSuccess = status.type === "success";
  const isReady = status.type === "ready";

  return (
    <main className="auth-page">
      <div className="auth-card verify-card" aria-live="polite">
        <div className="auth-brand">
          <div className="brand-mark">M</div>
          <span>MatchX</span>
        </div>

        {isReady ? (
          <form onSubmit={confirmEmail}>
            <div className="auth-header verify-state">
              <h1>E-poçtu təsdiqlə</h1>
              <p>
                E-poçt ünvanınızı təsdiqləmək üçün aşağıdakı hüquqi sənədləri
                qəbul etməyiniz tələb olunur.
              </p>
            </div>

            <label className="policy-acceptance">
              <input
                type="checkbox"
                checked={policiesAccepted}
                onChange={(event) => setPoliciesAccepted(event.target.checked)}
              />
              <span>
                <Link to="/legal/terms" target="_blank">İstifadəçi şərtlərini</Link>,{" "}
                <Link to="/privacy-policy" target="_blank">Məxfilik siyasətini</Link> və{" "}
                <Link to="/legal/cookie-policy" target="_blank">Cookie siyasətini</Link> oxudum və qəbul edirəm.
              </span>
            </label>

            <button className="auth-button" type="submit" disabled={!policiesAccepted}>
              Qəbul et və təsdiqlə
            </button>
          </form>
        ) : isLoading ? (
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
