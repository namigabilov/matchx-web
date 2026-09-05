// Bütün backend çağırışları bu fayldan keçir.
// Base URL .env-dən oxunur, kodun içində heç yerdə hardcode yoxdur —
// backend adresi dəyişsə belə yalnız .env faylını yeniləmək kifayətdir.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");

/**
 * MatchX backend-i "success/message/statusCode" şəklində IResult qaytarır.
 * Bu funksiya cavabı ortaq bir şəklə salır ki, komponentlərdə hər dəfə
 * fetch/response detallarıyla məşğul olmaq lazım gəlməsin.
 */
async function callApi(path, { method = "POST", query = {}, body: requestBody } = {}) {
  if (!API_BASE_URL) {
    return {
      success: false,
      message: "API ünvanı qurulmayıb. Zəhmət olmasa dəyişəni yoxlayın.",
    };
  }

  let url;
  try {
    url = new URL(`${API_BASE_URL}${path}`);
  } catch {
    return {
      success: false,
      message: "API ünvanı düzgün qurulmayıb.",
    };
  }
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  let response;
  try {
    response = await fetch(url.toString(), {
      method,
      headers: requestBody ? { "Content-Type": "application/json" } : undefined,
      body: requestBody ? JSON.stringify(requestBody) : undefined,
    });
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

// Backend route-u: nam/Anonymous/VerifyEmail
// E-poçtdakı /verify?token=...&id=... səhifəsində istifadəçi hüquqi sənədləri
// qəbul etdikdən sonra çağırılır.
export function verifyEmail({ token, id }) {
  return callApi("/nam/Anonymous/VerifyEmail", {
    query: { token, userId: id },
  });
}

// --- Turnir sazişi ---
// Linkdəki token backend tərəfindən yoxlanılır. Backend cavab olaraq ən azı
// { success, data: { tournamentName, agreementVersion, firstName, lastName,
// teamName, phoneNumber, appUsername } } qaytarmalıdır.
export function getTournamentAgreement(token) {
  return callApi("/nam/TournamentAgreement", {
    method: "GET",
    query: { token },
  });
}

// Backend tokeni yenidən yoxlamalı və hansı turnir/komandaya aid olduğunu
// yalnız token əsasında müəyyən etməlidir.
export function acceptTournamentAgreement(payload) {
  return callApi("/nam/TournamentAgreement/Accept", {
    body: payload,
  });
}

// --- Ana səhifə ---
// Bu enum backend-dəki AdImageSize enum-unun sıra dəyərlərini izləyir.
// Home-da geniş, lakin məzmunu sıxışdırmayan 3:1 reklam sahəsi istifadə olunur.
export const adImageSize = Object.freeze({
  size1x1: 0,
  size2x1: 1,
  size3x1: 2,
  size4x1: 3,
});

export function getTournaments() {
  return callApi("/nam/Tournaments/GetAll", { method: "GET" });
}

export function getTournamentById(tournamentId) {
  return callApi("/nam/Tournaments/GetById", {
    method: "GET",
    query: { tournamentId },
  });
}

// Oyunçu axtarışı və sıralaması. `sort: 1` bombardir, `sort: 2` son aktivlikdir.
// Backend page dəyərini sıfırdan qəbul edir.
export function searchUsers({
  minGoal = 0,
  maxGoal = 0,
  minAge = 0,
  maxAge = 0,
  search = "",
  sort = 1,
  hasTeam = true,
  page = 0,
} = {}) {
  return callApi("/nam/Search/UserSearchResult", {
    body: { minGoal, maxGoal, minAge, maxAge, search, sort, hasTeam, page },
  });
}

export function getNextAd(imageSize = adImageSize.size3x1) {
  return callApi("/nam/Ads/Next", {
    method: "GET",
    query: { imageSize },
  });
}

// Endpoint adı backend-də bu şəkildə yazılıb; dəyişdirilməməlidir.
export function subscribeToNewsletter(email) {
  return callApi("/nam/Anonymous/Subcsribe", {
    method: "GET",
    query: { email },
  });
}
