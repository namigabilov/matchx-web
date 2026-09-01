// Bütün backend çağırışları bu fayldan keçir.
// Base URL .env-dən oxunur, kodun içində heç yerdə hardcode yoxdur —
// backend adresi dəyişsə belə yalnız .env faylını yeniləmək kifayətdir.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * MatchX backend-i "success/message/statusCode" şəklində IResult qaytarır.
 * Bu funksiya cavabı ortaq bir şəklə salır ki, komponentlərdə hər dəfə
 * fetch/response detallarıyla məşğul olmaq lazım gəlməsin.
 */
async function callApi(path, { method = "POST", query = {} } = {}) {
  const url = new URL(`${API_BASE_URL}${path}`);
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  let response;
  try {
    response = await fetch(url.toString(), { method });
  } catch {
    return {
      success: false,
      message: "Serverə qoşulmaq mümkün olmadı. İnternet bağlantınızı yoxlayın.",
    };
  }

  let body = null;
  try {
    body = await response.json();
  } catch {
    // Backend boş və ya JSON olmayan cavab qaytarıb.
  }

  if (!body) {
    return {
      success: response.ok,
      message: response.ok ? "Əməliyyat tamamlandı." : "Naməlum xəta baş verdi.",
    };
  }

  return body; // { success, message, statusCode, errorMessage, ... }
}

// --- Auth modulu altındakı endpoint-lər ---
// Backend route-u: nam/Auth/ForgetPass  (dəyişməz, sadəcə burada tanımlıdır)
export function requestPasswordReset(email) {
  return callApi("/nam/Auth/ForgetPass", { query: { email } });
}

// Backend route-u: nam/Anonymous/UpdatePass  (dəyişməz, sadəcə burada tanımlıdır)
export function confirmPasswordReset({ token, userId, newPass }) {
  return callApi("/nam/Anonymous/UpdatePass", {
    query: { token, userId, newPass },
  });
}
