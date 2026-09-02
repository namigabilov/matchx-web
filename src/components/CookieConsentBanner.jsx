import { useState } from "react";
import { Link } from "react-router-dom";

const CONSENT_COOKIE = "matchx_cookie_consent";
const ONE_YEAR = 60 * 60 * 24 * 365;

function getCookie(name) {
  const value = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));

  return value ? decodeURIComponent(value.split("=").slice(1).join("=")) : null;
}

function saveConsent(preferences) {
  const value = encodeURIComponent(JSON.stringify({ preferences, savedAt: new Date().toISOString() }));
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${ONE_YEAR}; Path=/; SameSite=Lax${secure}`;
}

export default function CookieConsentBanner() {
  const [hasConsent, setHasConsent] = useState(() => Boolean(getCookie(CONSENT_COOKIE)));
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    functional: false,
    analytics: false,
    marketing: false,
  });

  if (hasConsent) return null;

  function updatePreference(name) {
    setPreferences((current) => ({ ...current, [name]: !current[name] }));
  }

  function accept(preferencesToSave) {
    saveConsent({ necessary: true, ...preferencesToSave });
    setHasConsent(true);
  }

  return (
    <section className="cookie-consent" role="dialog" aria-label="Cookie seçimləri">
      <div className="cookie-consent-copy">
        <h2>Cookie seçimləriniz</h2>
        <p>
          Saytın işləməsi üçün zəruri cookie-lərdən istifadə edirik. İstəyə bağlı
          cookie-ləri də aşağıdan seçib qəbul edə bilərsiniz. Ətraflı məlumat üçün{" "}
          <Link to="/legal/cookie-policy">Cookie siyasətinə</Link> baxın.
        </p>
      </div>

      {showPreferences && (
        <fieldset className="cookie-options">
          <legend>İcazə verilən cookie-lər</legend>
          <label className="cookie-option is-required">
            <input type="checkbox" checked disabled />
            <span><strong>Zəruri</strong> — saytın əsas funksiyaları üçün tələb olunur.</span>
          </label>
          <label className="cookie-option">
            <input type="checkbox" checked={preferences.functional} onChange={() => updatePreference("functional")} />
            <span><strong>Funksional</strong> — seçimlərinizi və rahat istifadəni yadda saxlayır.</span>
          </label>
          <label className="cookie-option">
            <input type="checkbox" checked={preferences.analytics} onChange={() => updatePreference("analytics")} />
            <span><strong>Analitika</strong> — saytı necə istifadə etdiyinizi anlamağa kömək edir.</span>
          </label>
          <label className="cookie-option">
            <input type="checkbox" checked={preferences.marketing} onChange={() => updatePreference("marketing")} />
            <span><strong>Marketinq</strong> — sizə uyğun məzmun və reklamlar üçün istifadə olunur.</span>
          </label>
        </fieldset>
      )}

      <div className="cookie-consent-actions">
        <button className="cookie-button cookie-button-secondary" type="button" onClick={() => setShowPreferences((open) => !open)}>
          {showPreferences ? "Seçimləri gizlət" : "Seçimləri idarə et"}
        </button>
        {showPreferences && (
          <button className="cookie-button cookie-button-secondary" type="button" onClick={() => accept(preferences)}>
            Seçilənləri qəbul et
          </button>
        )}
        <button className="cookie-button cookie-button-primary" type="button" onClick={() => accept({ functional: true, analytics: true, marketing: true })}>
          Hamısını qəbul et
        </button>
      </div>
    </section>
  );
}
