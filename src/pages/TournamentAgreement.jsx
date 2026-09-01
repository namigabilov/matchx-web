import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
// import {
//   getTournamentAgreement,
//   acceptTournamentAgreement,
// } from "../api/client";

const AGREEMENT_VERSION = "1.0";

const agreementSections = [
  {
    number: "01",
    title: "Ümumi müddəalar",
    content: [
      "Bu Saziş Matics MMC tərəfindən təşkil olunan futbol turnirlərində iştirak edən komandaların, onların nümayəndələrinin və komanda üzvlərinin turnirdə iştirak şərtlərini, maliyyə öhdəliklərini, məsuliyyətlərini və turnir təşkilatçısı ilə münasibətlərini müəyyən edir.",
      "Turnirə qoşulan hər bir komanda və həmin komandanın turnirdə iştirak edən üzvləri aşağıda göstərilən şərtləri oxuduqlarını, başa düşdüklərini və qəbul etdiklərini təsdiq edirlər.",
      "Komandanın turnirə qeydiyyatdan keçirilməsi və oyunlarda iştirak etməsi bu Sazişin şərtlərinin qəbul edilməsi kimi qiymətləndirilir.",
      "Komanda nümayəndəsi tərəfindən verilən təsdiq komandanın turnirdə iştirak edən üzvləri üçün də tətbiq edilir. Komanda nümayəndəsi komanda üzvlərinin turnir şərtləri, ödəniş öhdəlikləri və davranış qaydaları barədə məlumatlandırılmasına görə məsuliyyət daşıyır.",
    ],
  },

  {
    number: "02",
    title: "Turnirə iştirak",
    content: [
      "Turnirdə iştirak etmək istəyən hər bir komanda Matics MMC tərəfindən müəyyən edilmiş qeydiyyat prosedurundan keçməli və tələb olunan məlumatları təqdim etməlidir.",
      "Komanda qeydiyyatdan keçərkən təqdim etdiyi məlumatların düzgün və aktual olmasına görə məsuliyyət daşıyır.",
      "Komanda heyətinə daxil edilən oyunçuların turnirdə iştirak etmək üçün lazımi razılığa malik olması, təqdim edilən məlumatların düzgünlüyü və həmin şəxslərin komandaya aid olması komandanın məsuliyyətindədir.",
      "Turnir təşkilatçısı təqdim edilmiş məlumatların doğruluğunu yoxlamaq, zəruri hallarda əlavə məlumat və ya təsdiq tələb etmək hüququna malikdir.",
      "Yanlış, saxta və ya başqa şəxsin məlumatlarından istifadə edilməsi müəyyən edildikdə komandanın və ya müvafiq oyunçunun turnirdə iştirakına məhdudiyyət qoyula bilər.",
    ],
  },

  {
    number: "03",
    title: "Komandanın və komanda üzvlərinin məsuliyyəti",
    content: [
      "Turnirə qoşulan komanda və onun bütün üzvləri turnirdə iştirakla bağlı öz üzərlərinə düşən məsuliyyəti qəbul edirlər.",
      "Komanda turnir qaydalarına riayət etməyə, oyunlara vaxtında gəlməyə, müəyyən edilmiş ödənişləri vaxtında həyata keçirməyə, yalnız qeydiyyatdan keçmiş və icazə verilmiş oyunçulardan istifadə etməyə və digər iştirakçıların hüquqlarına hörmət etməyə razılıq verir.",
      "Komanda turnirin normal keçirilməsinə mane ola biləcək davranışlardan çəkinməli və təşkilatçı tərəfindən verilən qanuni və turnir qaydalarına uyğun qərarlara riayət etməlidir.",
    ],
  },

  {
    number: "04",
    title: "Turnir ödənişləri",
    content: [
      "Turnirdə iştirak haqqı Matics MMC tərəfindən turnirin şərtlərinə uyğun olaraq əvvəlcədən müəyyən edilir.",
      "Ödəniş turnirin tam iştirak haqqı formasında əvvəlcədən, oyun başına, mərhələ və ya tur üzrə və ya təşkilatçı tərəfindən əvvəlcədən müəyyən edilmiş digər formada tələb oluna bilər.",
      "Ödənişin məbləği, son ödəniş tarixi və ödəniş üsulu komandanın turnirə qeydiyyatı zamanı və ya turnir başlamazdan əvvəl komandaya bildirilir.",
      "Komanda müəyyən edilmiş ödəniş öhdəliyini vaxtında yerinə yetirməyə borcludur.",
    ],
  },

  {
    number: "05",
    title: "Ödəniş edilmədikdə",
    content: [
      "Komanda tərəfindən müəyyən edilmiş ödənişin vaxtında həyata keçirilməməsi komandanın maliyyə öhdəliyinin aradan qalxması demək deyil.",
      "Ödənilməmiş məbləğ komandanın təşkilatçı qarşısında borcu olaraq qalır.",
      "Matics MMC ödənilməmiş məbləğin könüllü qaydada ödənilməsi üçün komanda nümayəndəsinə bildiriş göndərə bilər.",
      "Borclanmanın davam etdiyi halda Matics MMC qüvvədə olan qanunvericiliyin icazə verdiyi hüquqi vasitələrdən istifadə etmək, o cümlədən borcun məhkəmə qaydasında tələb edilməsi üçün tədbirlər görmək hüququna malikdir.",
      "Qanunvericiliklə nəzərdə tutulduğu hallarda məsələ ilə bağlı müvafiq dövlət orqanlarına müraciət edilə bilər.",
    ],
  },

  {
    number: "06",
    title: "Oyuna gəlməmə",
    content: [
      "Turnirdə iştirak edən komanda təyin edilmiş oyun vaxtında oyuna gəlmədikdə və ya oyunda iştirakdan xəbərsiz və ya əsaslandırılmamış şəkildə imtina etdikdə, həmin oyunla bağlı müəyyən edilmiş ödəniş öhdəliyi qüvvədə qala bilər.",
      "Komandanın oyuna gəlməməsi digər komandanın, hakimin və turnir təşkilatçısının vaxt və resurs itirməsinə səbəb olduğundan, təşkilatçı turnir qaydalarına uyğun olaraq belə hal üçün müəyyən edilmiş maliyyə və intizam tədbirlərini tətbiq edə bilər.",
      "Komanda oyuna gəlməyəcəyini əvvəlcədən bildirdikdə belə, ödənişin ləğv edilməsi avtomatik hesab edilmir.",
    ],
  },

  {
    number: "07",
    title: "Rəqib komandanın oyuna gəlməməsi",
    content: [
      "Əgər oyunun keçirilməsi üçün hazır olan komanda müəyyən edilmiş vaxtda meydana gəldiyi halda rəqib komanda oyuna gəlməzsə, iştirak edən komandanın həmin oyun üçün ödənişinə təşkilatçı tərəfindən endirim tətbiq edilə və ya müəyyən edilmiş qaydada kompensasiya nəzərdə tutula bilər.",
      "Endirimin və ya kompensasiyanın məbləği konkret turnirin maliyyə və yarış qaydalarına əsasən müəyyən edilir.",
      "Rəqib komandanın gəlməməsi halında iştirak edən komandanın tam ödənişdən azad edilməsi avtomatik hüquq yaratmır.",
    ],
  },

  {
    number: "08",
    title: "Oyun vaxtı və gecikmə",
    content: [
      "Komandalar müəyyən edilmiş oyun vaxtından əvvəl oyun məkanında olmalı və oyuna hazırlıq prosesini vaxtında tamamlamalıdır.",
      "Komandanın gecikməsi oyunun başlanmasına və digər oyunların cədvəlinə təsir edərsə, təşkilatçı turnir qaydalarına uyğun intizam tədbiri tətbiq edə bilər.",
      "Uzunmüddətli və ya təkrarlanan gecikmələr komandanın turnirdən uzaqlaşdırılması ilə nəticələnə bilər.",
    ],
  },

  {
    number: "09",
    title: "Heyət və oyunçular",
    content: [
      "Turnirdə yalnız Matics MMC və ya turnirin administratorları tərəfindən təsdiqlənmiş oyunçular iştirak edə bilər.",
      "Komanda digər şəxsi qeydiyyatdan keçirilməmiş və ya başqa komandaya aid oyunçu kimi meydana çıxara bilməz.",
      "Qeydiyyatdan kənar oyunçunun iştirak etməsi, başqa oyunçunun məlumatlarından istifadə edilməsi və ya oyunçu qeydiyyatı ilə bağlı saxtakarlıq aşkar edildikdə təşkilatçı oyunun nəticəsini ləğv edə, komandaya texniki məğlubiyyət verə, oyunçunu turnirdən uzaqlaşdıra və ya komandanı turnirdən xaric edə bilər.",
    ],
  },

  {
    number: "10",
    title: "Hakim və təşkilatçı qərarları",
    content: [
      "Oyunlar zamanı hakim tərəfindən verilən qərarlara komanda və oyunçular tərəfindən hörmətlə yanaşılmalıdır.",
      "Hakim qərarları ilə bağlı etirazlar yalnız turnirin müəyyən edilmiş proseduruna uyğun şəkildə təqdim edilə bilər.",
      "Hakimə, təşkilatçıya və digər iştirakçılara qarşı təhqir, hədə-qorxu, aqressiv davranış və ya oyunun normal keçirilməsinə mane olan hərəkətlər yolverilməzdir.",
    ],
  },

  {
    number: "11",
    title: "Davranış qaydaları",
    content: [
      "Bütün komandalar və oyunçular turnir zamanı idman etikası və qarşılıqlı hörmət prinsiplərinə riayət etməlidirlər.",
      "Təhqir, hədə-qorxu, fiziki qarşıdurma, hakimə və digər iştirakçılara qarşı aqressiv davranış, qəsdən oyunu pozmaq, saxtakarlıq və digər iştirakçıların əmlakına zərər vurmaq yolverilməzdir.",
      "Qaydaların pozulmasına görə təşkilatçı müvafiq intizam tədbirləri tətbiq edə bilər.",
    ],
  },

  {
    number: "12",
    title: "Zərər və məsuliyyət",
    content: [
      "Komanda üzvlərinin hərəkətləri nəticəsində oyun məkanına, təşkilatçıya, digər komandaya və ya üçüncü şəxslərə maddi zərər vurulduqda, həmin zərərin ödənilməsi məsələsi qüvvədə olan qanunvericiliyə uyğun olaraq həll edilir.",
      "İştirakçılar oyun zamanı öz fiziki təhlükəsizliklərinə və şəxsi əşyalarına görə lazımi tədbirləri görməlidirlər.",
    ],
  },

  {
    number: "13",
    title: "Turnirdən uzaqlaşdırılma",
    content: [
      "Turnir qaydalarının ciddi və ya təkrar pozulması halında komanda və ya ayrı-ayrı oyunçular turnirdən uzaqlaşdırıla bilər.",
      "Ödəniş öhdəliyinin yerinə yetirilməməsi, saxta məlumat təqdim edilməsi, qeydiyyatdan keçməmiş oyunçudan istifadə, ciddi intizam pozuntusu və turnirin nəticələrinə qanunsuz müdaxilə uzaqlaşdırılma səbəblərinə daxil ola bilər.",
      "Turnirdən uzaqlaşdırılma əvvəl ödənilmiş iştirak haqqının avtomatik olaraq geri qaytarılması hüququ yaratmır.",
    ],
  },

  {
    number: "14",
    title: "Turnirin dəyişdirilməsi və təxirə salınması",
    content: [
      "Matics MMC hava şəraiti, texniki problemlər, oyun məkanının əlçatmaz olması, təhlükəsizlik məsələləri, fövqəladə hallar və digər əsaslı səbəblər olduqda oyunların vaxtını və ya keçirilmə qaydasını dəyişə bilər.",
      "Belə dəyişikliklər mümkün olduğu halda komandalara əvvəlcədən bildirilir.",
      "Turnirin təxirə salınması halında əvvəlcədən edilmiş ödənişlərin taleyi turnirin xüsusi qaydalarına və konkret vəziyyətə uyğun müəyyən edilir.",
    ],
  },

  {
    number: "15",
    title: "Ödənişlərin geri qaytarılması",
    content: [
      "Turnirə ödəniş edildikdən sonra komandanın şəxsi səbəblərdən turnirdə iştirak etməməsi ödənişin avtomatik geri qaytarılması hüququ yaratmır.",
      "Geri qaytarılma şərtləri turnirin qeydiyyat və maliyyə qaydalarında ayrıca müəyyən edilə bilər.",
      "Təşkilatçının səbəb olduğu və turnirin keçirilməsinə mane olan hallar üzrə ödənişlərin geri qaytarılması və ya digər kompensasiya məsələsi ayrıca qiymətləndirilir.",
    ],
  },

  {
    number: "16",
    title: "Məlumatların düzgünlüyü",
    content: [
      "Komanda nümayəndəsi tərəfindən təqdim edilən məlumatların düzgünlüyünə komanda özü cavabdehdir.",
      "Buraya komandanın adı, əlaqə məlumatları, oyunçuların məlumatları və turnirdə iştirak üçün tələb olunan digər məlumatlar daxildir.",
      "Məlumatlarda dəyişiklik olduqda komanda nümayəndəsi bu barədə təşkilatçıya vaxtında məlumat verməlidir.",
    ],
  },

  {
    number: "17",
    title: "Elektron təsdiq və imza",
    content: [
      "Komanda nümayəndəsinin bu Sazişi elektron formada təsdiqləməsi, müvafiq checkbox-u işarələməsi və ya platformada nəzərdə tutulmuş elektron təsdiq mexanizmindən istifadə etməsi Sazişin şərtləri ilə tanış olduğunu və onları qəbul etdiyini göstərir.",
      "Elektron təsdiq zamanı sistem tərəfindən təsdiq edən şəxsin hesab məlumatı, təsdiq tarixi və vaxtı, IP ünvanı, istifadə olunan cihaz və ya brauzer haqqında texniki məlumat və qəbul edilmiş Sazişin versiyası qeyd edilə bilər.",
      "Bu məlumatlar Sazişin hansı versiyasının və nə vaxt qəbul edildiyini müəyyən etmək məqsədilə saxlanıla bilər.",
    ],
  },

  {
    number: "18",
    title: "Sazişin qüvvəyə minməsi",
    content: [
      "Bu Saziş komandanın turnirə qeydiyyatı və elektron təsdiqi ilə qüvvəyə minir.",
      "Sazişin şərtləri turnirin bütün iştirak müddəti ərzində tətbiq edilir.",
      "Turnir təşkilatçısı gələcək turnirlər üçün bu Sazişə dəyişikliklər edə bilər. Yeni şərtlər müvafiq turnirin qeydiyyatı zamanı iştirakçılara təqdim edilir.",
    ],
  },

  {
    number: "19",
    title: "Mübahisələrin həlli",
    content: [
      "Bu Sazişlə bağlı yaranan fikir ayrılıqları ilkin olaraq tərəflər arasında danışıqlar yolu ilə həll edilməyə çalışılır.",
      "Mübahisənin danışıqlar yolu ilə həll edilməsi mümkün olmadıqda məsələ Azərbaycan Respublikasının qüvvədə olan qanunvericiliyinə uyğun qaydada həll edilir.",
      "Tərəflərin hüquq və öhdəlikləri Azərbaycan Respublikasının tətbiq olunan qanunvericiliyi ilə müəyyən edilir.",
    ],
  },

  {
    number: "20",
    title: "Yekun müddəalar",
    content: [
      "Turnirə qoşulan komanda və onun iştirakçıları bu Sazişdə göstərilən şərtləri oxuduqlarını, başa düşdüklərini və qəbul etdiklərini təsdiq edirlər.",
      "Komanda nümayəndəsi komandanın turnirdə iştirak edən üzvlərinin də turnir qaydaları və bu Saziş barədə məlumatlandırılmasına görə məsuliyyət daşıyır.",
      "Turnirdə iştirak etmək üçün təsdiq verməklə komanda bu Sazişdə göstərilən şərtləri oxuduğunu, başa düşdüyünü və komandası adından qəbul etdiyini təsdiq edir.",
    ],
  },
];

export default function TournamentAgreement() {
  const [searchParams] = useSearchParams();

  const tournamentId = searchParams.get("tournamentId");
  const teamId = searchParams.get("teamId");

  const [agreement, setAgreement] = useState(null);
  const [loading, setLoading] = useState(true);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [teamName, setTeamName] = useState("");
  const [appUsername, setAppUsername] = useState("");

  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    async function loadAgreement() {
      try {
        /*
         * Backend-dən real məlumatı burada al:
         *
         * const result = await getTournamentAgreement({
         *   tournamentId,
         *   teamId,
         * });
         *
         * setAgreement(result);
         * setFirstName(result.user.firstName);
         * setLastName(result.user.lastName);
         * setTeamName(result.team.name);
         */

        // Demo
        setAgreement({
          tournamentName: "MatchX Summer League",
          version: AGREEMENT_VERSION,
        });
      } catch (error) {
        setStatus({
          type: "error",
          text: "Turnir məlumatlarını yükləmək mümkün olmadı.",
        });
      } finally {
        setLoading(false);
      }
    }

    if (tournamentId && teamId) {
      loadAgreement();
    } else {
      setStatus({
        type: "success",
        text: "Məlumatları düzgün doldurduğunuzdan əmin olun.",
      });
      setLoading(false);
    }
  }, [tournamentId, teamId]);

  async function handleAccept() {
    // Frontend heç bir yoxlama aparmır — bütün validasiya (boş sahələr,
    // komandanın mövcudluğu, istifadəçinin komandaya aidiyyəti və s.)
    // backend tərəfindən həyata keçirilir. Frontend sadəcə daxil edilən
    // məlumatları olduğu kimi göndərir.
    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/nam/tournament-agreement", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tournamentId,
          teamId,
          teamName,
          firstName,
          lastName,
          phoneNumber,
          appUsername,
          agreementVersion: AGREEMENT_VERSION,
          accepted,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message);
      }

      setStatus({
        type: "success",
        text: "Saziş uğurla qəbul edildi.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        text:
          error?.message ||
          "Sazişi qəbul etmək mümkün olmadı. Yenidən cəhd edin.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="agreement-page">
        <div className="agreement-loading">
          <div className="loading-spinner" />
          <p>Məlumatlar yüklənir...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="agreement-page">
      <div className="agreement-container">

        {/* HEADER */}
        <header className="agreement-header">
          <div className="agreement-brand">
            <div className="agreement-logo">M</div>
            <span>MatchX</span>
          </div>

          <div className="agreement-label">
            TURNİR SAZİŞİ
          </div>

          <h1>
            Turnir iştirak
            <br />
            <span>və ödəniş sazişi</span>
          </h1>

          <p>
            Turnirdə iştirak etməzdən əvvəl aşağıdakı şərtləri
            diqqətlə oxuyun. Sazişi təsdiqləməklə komandanızın
            adından bu şərtləri qəbul etmiş olursunuz.
          </p>

          {agreement && (
            <div className="agreement-info">
              <div>
                <span>Turnir</span>
                <strong>{agreement.tournamentName}</strong>
              </div>

              <div>
                <span>Versiya</span>
                <strong>{agreement.version}</strong>
              </div>
            </div>
          )}
        </header>

        {/* NOTICE */}
        <div className="agreement-notice">
          <div className="notice-icon">!</div>

          <div>
            <strong>Vacib məlumat</strong>
            <p>
              Bu sənədi təsdiqləməzdən əvvəl bütün müddəaları
              oxuduğunuzdan əmin olun. Elektron təsdiqiniz sistemdə
              qeyd olunur.
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <section className="agreement-content">
          {agreementSections.map((section) => (
            <article
              className="agreement-section"
              id={`section-${section.number}`}
              key={section.number}
            >
              <div className="agreement-section-number">
                {section.number}
              </div>

              <div className="agreement-section-body">
                <h2>{section.title}</h2>

                {section.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </section>

        {/* ACCEPTANCE */}
        <section className="acceptance-card">
          <div className="acceptance-header">
            <span className="agreement-label">
              ELEKTRON TƏSDİQ
            </span>

            <h2>Sazişi təsdiqləyin</h2>

            <p>
              Aşağıdakı məlumatlarınızı yoxlayın və sazişi qəbul
              etmək üçün təsdiqləyin.
            </p>
          </div>

          {status && (
            <div className={`agreement-alert ${status.type}`}>
              <span>
                {status.type === "success" ? "✓" : "!"}
              </span>

              <p>{status.text}</p>
            </div>
          )}

          <div className="signature-grid">
            <div className="signature-field">
              <label htmlFor="firstName">Ad</label>

              <input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Adınız"
                disabled={submitting}
              />
            </div>

            <div className="signature-field">
              <label htmlFor="lastName">Soyad</label>

              <input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Soyadınız"
                disabled={submitting}
              />
            </div>
          </div>

          <div className="signature-field">
            <label htmlFor="teamName">Komanda adı</label>

            <input
              id="teamName"
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Komandanızın adı"
              disabled={submitting}
            />
          </div>

          <div className="signature-grid">
            <div className="signature-field">
              <label htmlFor="phoneNumber">Nömrə</label>

              <input
                id="phoneNumber"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Telefon nömrəniz"
                disabled={submitting}
              />
            </div>

            <div className="signature-field">
              <label htmlFor="appUsername">App username</label>

              <input
                id="appUsername"
                type="text"
                value={appUsername}
                onChange={(e) => setAppUsername(e.target.value)}
                placeholder="Komandadakı istifadəçi adınız"
                disabled={submitting}
              />
            </div>
          </div>

          <div className="accept-checkbox">
            <input
              id="acceptAgreement"
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              disabled={submitting}
            />

            <label htmlFor="acceptAgreement">
              Mən bu Sazişi tam oxudum, başa düşdüm və yuxarıda
              göstərilən bütün şərtləri komandam adından qəbul edirəm.
              Təqdim etdiyim məlumatların doğru olduğunu təsdiq edirəm.
            </label>
          </div>

          <button
            className="agreement-submit"
            onClick={handleAccept}
            disabled={submitting}
          >
            {submitting
              ? "Təsdiqlənir..."
              : "Sazişi qəbul edirəm"}
          </button>

          <p className="acceptance-footnote">
            Saziş versiyası: {AGREEMENT_VERSION} · Elektron təsdiq
            sistem tərəfindən qeydə alınır.
          </p>
        </section>

        <footer className="agreement-footer">
          <strong>Matics MMC</strong>
          <span>© {new Date().getFullYear()} MatchX</span>
        </footer>
      </div>
    </main>
  );
}