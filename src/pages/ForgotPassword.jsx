import { useState } from "react";
import { Link } from "react-router-dom";
import { requestPasswordReset } from "../api/client";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setStatus(null);

    try {
      const result = await requestPasswordReset(email.trim());

      setStatus({
        type: result.success ? "success" : "error",
        text:
          result.message ||
          (result.success
            ? "Şifrə bərpası üçün keçid e-poçtunuza göndərildi."
            : "Xəta baş verdi, yenidən cəhd edin."),
      });
    } catch {
      setStatus({
        type: "error",
        text: "Xəta baş verdi. Bir qədər sonra yenidən cəhd edin.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">

        <div className="auth-brand">
          <div className="brand-mark">M</div>
          <span>MatchX</span>
        </div>

        <div className="auth-header">
          <h1>Şifrəni unutdum</h1>

          <p>
            E-poçt ünvanınızı daxil edin. Şifrənizi yeniləmək üçün
            sizə keçid göndərəcəyik.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {status && (
            <div className={`auth-alert ${status.type}`}>
              <span className="alert-icon">
                {status.type === "success" ? "✓" : "!"}
              </span>

              <p>{status.text}</p>
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="email">
              E-poçt
            </label>

            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sen@example.com"
            />
          </div>

          <button
            className="auth-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Göndərilir..." : "Keçid göndər"}
          </button>
        </form>

        <div className="auth-back">
          <Link to="/login">
            ← Giriş səhifəsinə qayıt
          </Link>
        </div>

        <div className="auth-footer">
          <span>© {new Date().getFullYear()} MatchX</span>
        </div>
      </div>
    </main>
  );
}
