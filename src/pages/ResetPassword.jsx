import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { confirmPasswordReset } from "../api/client";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");
  const userId = searchParams.get("id");

  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const linkIsValid = Boolean(token && userId);

  async function handleSubmit(e) {
    e.preventDefault();

    if (newPass !== confirmPass) {
      setStatus({
        type: "error",
        text: "Şifrələr uyğun gəlmir.",
      });
      return;
    }

    if (newPass.length < 6) {
      setStatus({
        type: "error",
        text: "Şifrə ən azı 6 simvol olmalıdır.",
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const result = await confirmPasswordReset({
        token,
        userId,
        newPass,
      });

      if (result.success) {
        setDone(true);
      } else {
        setStatus({
          type: "error",
          text:
            result.message ||
            "Şifrə yenilənmədi. Zəhmət olmasa yenidən cəhd edin.",
        });
      }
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

        {!linkIsValid ? (
          <>
            <div className="auth-header">
              <h1>Keçid etibarsızdır</h1>
              <p>
                Şifrə bərpa keçidi etibarsızdır və ya müddəti bitib.
              </p>
            </div>

            <div className="auth-alert error">
              <span className="alert-icon">!</span>

              <p>
                Yeni şifrə təyin etmək üçün yeni bərpa keçidi tələb edin.
              </p>
            </div>

            <Link
              to="/forgot-pass"
              className="auth-button"
            >
              Yeni keçid tələb et
            </Link>
          </>
        ) : done ? (
          <>
            <div className="auth-header">
              <div className="success-icon">✓</div>

              <h1>Şifrə yeniləndi</h1>

              <p>
                Şifrəniz uğurla dəyişdirildi. Artıq yeni şifrənizlə
                hesabınıza daxil ola bilərsiniz.
              </p>
            </div>

            <Link
              to="/"
              className="auth-button"
            >
              Ana səhifəyə qayıt
            </Link>
          </>
        ) : (
          <>
            <div className="auth-header">
              <h1>Yeni şifrə</h1>

              <p>
                Hesabınız üçün yeni şifrə təyin edin.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {status && (
                <div className={`auth-alert ${status.type}`}>
                  <span className="alert-icon">!</span>
                  <p>{status.text}</p>
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="newPass">
                  Yeni şifrə
                </label>

                <input
                  id="newPass"
                  type="password"
                  required
                  autoComplete="new-password"
                  placeholder="Yeni şifrənizi daxil edin"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="confirmPass">
                  Şifrəni təsdiqləyin
                </label>

                <input
                  id="confirmPass"
                  type="password"
                  required
                  autoComplete="new-password"
                  placeholder="Şifrəni yenidən daxil edin"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                />
              </div>

              <p className="password-hint">
                Şifrə ən azı 6 simvoldan ibarət olmalıdır.
              </p>

              <button
                className="auth-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "Yenilənir..." : "Şifrəni yenilə"}
              </button>
            </form>
          </>
        )}

        <div className="auth-footer">
          <span>© {new Date().getFullYear()} MatchX</span>
        </div>
      </div>
    </main>
  );
}
