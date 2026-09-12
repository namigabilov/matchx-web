export const privacyPolicyDocument = {
  title: "Məxfilik siyasəti",
  heading: ["Məxfilik", "siyasəti"],
  type: "privacy-policy",
  documentType: "Məxfilik siyasəti",
  audience: "user",
  acceptance: { required: false },
  version: "1.0",
  effectiveDate: "1 sentyabr 2026",
  lastUpdated: "1 sentyabr 2026",
  description:
    "MatchX istifadəçilərinin şəxsi məlumatlarının hansı məqsədlərlə toplandığını, istifadə edildiyini, saxlanıldığını və qorunduğunu, istifadəçi hüquqlarını və məlumatların üçüncü tərəflərlə paylaşılması hallarını izah edən hüquqi sənəddir..",
  sections: [
    { id: "general", title: "Ümumi müddəalar" },
    { id: "data", title: "Topladığımız məlumatlar" },
    { id: "usage", title: "Məlumatlardan istifadə" },
    { id: "sharing", title: "Məlumatların paylaşılması" },
    { id: "storage", title: "Məlumatların saxlanılması" },
    { id: "security", title: "Təhlükəsizlik" },
    { id: "cookies", title: "Cookie və texniki məlumatlar" },
    { id: "rights", title: "İstifadəçi hüquqları" },
    { id: "children", title: "Yetkinlik yaşına çatmayanlar" },
    { id: "changes", title: "Siyasət dəyişiklikləri" },
    { id: "contact", title: "Əlaqə" },
  ],
  contact: { email: "support@matchx.az" },
  path: "/privacy-policy",
  hubDescription: "MatchX istifadəçilərinin şəxsi məlumatlarının hansı məqsədlərlə toplandığını, istifadə edildiyini, saxlanıldığını və qorunduğunu, istifadəçi hüquqlarını və məlumatların üçüncü tərəflərlə paylaşılması hallarını izah edən hüquqi sənəddir.",
  audienceLabel: "Everyone",
};

export const deleteAccountDocument = {
  title: "Hesabın silinməsi",
  heading: ["Hesabın", "silinməsi"],
  type: "delete-account",
  documentType: "Hesabın silinməsi",
  audience: "user",
  acceptance: { required: false },
  version: "1.0",
  effectiveDate: "1 sentyabr 2026",
  lastUpdated: "1 sentyabr 2026",
  description:
    "MatchX hesabınızı və onunla əlaqəli şəxsi məlumatları necə silə biləcəyinizi, hansı məlumatların silindiyini, hansılarının saxlanıldığını və silinmənin nə qədər vaxt apardığını izah edən səhifə.",
  sections: [
    { id: "how", title: "Hesabı necə silmək olar" },
    { id: "email", title: "E-poçt vasitəsilə sorğu" },
    { id: "deleted", title: "Silinən məlumatlar" },
    { id: "kept", title: "Saxlanılan məlumatlar" },
    { id: "timeline", title: "Silinmə müddəti" },
    { id: "contact", title: "Əlaqə" },
  ],
  contact: { email: "support@matchx.az" },
  path: "/delete-account",
  hubDescription:
    "MatchX hesabınızın və şəxsi məlumatlarınızın silinməsini tətbiq daxilindən və ya e-poçt sorğusu ilə necə tələb edə biləcəyinizi addım-addım izah edir.",
  audienceLabel: "Everyone",
};

const placeholderContent = "";

function createPlaceholderDocument({
  title,
  type,
  path,
  audience,
  audienceLabel,
  description,
  sectionTitles,
}) {
  return {
    title,
    type,
    path,
    audience,
    audienceLabel,
    documentType: title,
    version: "1.0",
    effectiveDate: "1 sentyabr 2026",
    lastUpdated: "1 sentyabr 2026",
    description,
    acceptance: { required: true, relationship: audience },
    sections: sectionTitles.map((section, index) => ({
      id: `${type}-${index + 1}`,
      title: typeof section === "string" ? section : section.title,
      placeholder:
        typeof section === "string" ? placeholderContent : section.placeholder || placeholderContent,
      subsections: typeof section === "string" ? [] : section.subsections || [],
    })),
  };
}

export const userTermsDocument = createPlaceholderDocument({

  title: "İstifadəçi Şərtləri",

  type: "user-terms",

  path: "/legal/terms",

  audience: "user",

  audienceLabel: "MatchX istifadəçiləri",

  description: "MatchX platformasından istifadə edən adi istifadəçilərin platformadan təhlükəsiz, qanuni və düzgün şəkildə istifadə etməsi üçün əsas qaydaları, istifadəçi hüquq və öhdəliklərini, hesab istifadəsini, platforma funksiyalarından yararlanma şərtlərini, istifadəçi məzmununun paylaşılmasını, ödənişli xidmətləri, turnir və komanda funksiyalarını, reklam və üçüncü tərəf xidmətlərindən istifadəni, məxfilik və əqli mülkiyyət məsələlərini, həmçinin qaydaların pozulması zamanı tətbiq edilə biləcək məhdudiyyətləri müəyyən edən hüquqi sənəddir. Bu Şərtlər MatchX-in veb-saytından, mobil tətbiqlərindən və digər təqdim etdiyi rəqəmsal xidmətlərdən istifadə edən bütün adi istifadəçilərə tətbiq olunur.",

  sectionTitles: [

    {
      title: "ÜMUMİ MÜDDƏALAR",

      subsections: [

        {
          title: "Şərtlərin məqsədi",

          placeholder: "Bu Şərtlərin məqsədi istifadəçilərin MatchX platformasından istifadə qaydalarını, hüquq və öhdəliklərini müəyyən etməkdir.\n\nBu Şərtlər hesab istifadəsi, platforma funksiyaları, istifadəçi davranışı, məzmun, ödənişlər, turnirlər, reklamlar və digər xidmətlərlə bağlı əsas qaydaları tənzimləyir."
        },

        {
          title: "Tətbiq sahəsi",

          placeholder: "Bu Şərtlər MatchX-in veb-saytından, mobil tətbiqlərindən və digər rəqəmsal xidmətlərindən istifadə edən bütün istifadəçilərə tətbiq edilir."
        },

        {
          title: "Şərtlərin qəbulu",

          placeholder: "MatchX-də hesab yaratmaqla, Platformadan istifadə etməklə və ya təqdim edilən xidmətlərdən yararlanmaqla istifadəçi bu Şərtləri oxuduğunu, başa düşdüyünü və qəbul etdiyini təsdiq edir."
        },

        {
          title: "Digər sənədlər",

          placeholder: "Bu Şərtlər MatchX-in Məxfilik Siyasəti, Cookie Siyasəti, Reklam Şərtləri və digər tətbiq olunan hüquqi sənədləri ilə birlikdə tətbiq edilir.\n\nKonkret məsələ ayrıca hüquqi sənədlə daha ətraflı tənzimləndikdə həmin sənədin müvafiq müddəaları tətbiq edilir."
        }

      ],
    },

    {
      title: "MATCHX XİDMƏTLƏRİ",

      subsections: [

        {
          title: "Platforma",

          placeholder: "MatchX istifadəçilərə futbol və idmanla bağlı məlumat, komanda və oyunçu funksiyaları, turnirlər, sosial imkanlar, mesajlaşma və digər rəqəmsal xidmətlər təqdim edə bilər."
        },

        {
          title: "Xidmətlərin dəyişdirilməsi",

          placeholder: "MatchX Platformanın funksiyalarını, dizaynını, məzmununu və texniki imkanlarını dəyişdirmək, yeniləmək, məhdudlaşdırmaq və ya müəyyən funksiyaları dayandırmaq hüququna malikdir."
        },

        {
          title: "Xidmətin dayandırılması",

          placeholder: "Texniki xidmət, təhlükəsizlik, hüquqi öhdəliklər və ya digər əsaslarla MatchX Platformanın müəyyən hissəsini müvəqqəti və ya daimi olaraq dayandıra bilər."
        }

      ],
    },

    {
      title: "İSTİFADƏÇİ HESABI",

      subsections: [

        {
          title: "Hesab yaratma",

          placeholder: "MatchX-in müəyyən funksiyalarından istifadə etmək üçün istifadəçinin hesab yaratması tələb oluna bilər.\n\nİstifadəçi qeydiyyat zamanı tələb olunan məlumatları düzgün və aktual təqdim etməlidir."
        },

        {
          title: "Hesab təhlükəsizliyi",

          placeholder: "İstifadəçi hesab məlumatlarının və giriş vasitələrinin məxfiliyini qorumağa və hesabından edilən fəaliyyətlərə görə məsuliyyət daşımağa borcludur."
        },

        {
          title: "Hesab paylaşımı",

          placeholder: "İstifadəçi öz hesabını başqa şəxslə paylaşmamalı və başqa şəxsin hesabından icazəsiz istifadə etməməlidir."
        },

        {
          title: "Hesab məlumatları",

          placeholder: "MatchX təhlükəsizlik, hüquqi və texniki səbəblərlə hesab məlumatlarının təsdiqlənməsini və ya yenilənməsini tələb edə bilər."
        }

      ],
    },

    {
      title: "İSTİFADƏÇİ ÖHDƏLİKLƏRİ",

      subsections: [

        {
          title: "Qanuni istifadə",

          placeholder: "İstifadəçi MatchX-dən yalnız qanuni məqsədlərlə və bu Şərtlərə uyğun istifadə etməlidir."
        },

        {
          title: "Düzgün məlumat",

          placeholder: "İstifadəçi Platformada təqdim etdiyi məlumatların doğru, tam və yanıltıcı olmamasını təmin etməlidir."
        },

        {
          title: "Digər istifadəçilər",

          placeholder: "İstifadəçi digər şəxslərin hüquqlarına, şəxsi həyatına, təhlükəsizliyinə və qanuni maraqlarına hörmət etməlidir."
        },

        {
          title: "Sui-istifadə",

          placeholder: "İstifadəçi Platformanın funksiyalarından spam, manipulyasiya, dələduzluq, təqib və ya digər sui-istifadə məqsədləri ilə istifadə etməməlidir."
        }

      ],
    },

    {
      title: "QADAĞAN EDİLMİŞ FƏALİYYƏTLƏR",

      subsections: [

        {
          title: "Qanunsuz fəaliyyət",

          placeholder: "MatchX qanunla qadağan edilmiş və ya qanunsuz fəaliyyətlərin həyata keçirilməsi üçün istifadə edilə bilməz."
        },

        {
          title: "Saxta hesablar",

          placeholder: "Başqa şəxsin adından saxta hesab yaratmaq, başqa şəxsi təqlid etmək və ya istifadəçiləri hesabın sahibi barədə yanıltmaq qadağandır."
        },

        {
          title: "Manipulyasiya",

          placeholder: "Platformanın statistikalarını, nəticələrini, reytinqlərini, səsvermələrini və digər məlumatlarını süni və ya icazəsiz yollarla manipulyasiya etmək qadağandır."
        },

        {
          title: "Texniki müdaxilə",

          placeholder: "Platformanın təhlükəsizliyini pozmaq, sistemlərə icazəsiz giriş əldə etmək, zərərli kod yerləşdirmək və ya xidmətlərin normal fəaliyyətinə mane olmaq qadağandır."
        }

      ],
    },

    {
      title: "İSTİFADƏÇİ MƏZMUNU",

      subsections: [

        {
          title: "Məzmunun paylaşılması",

          placeholder: "İstifadəçi MatchX-də mətn, şəkil, video, şərh və digər məzmun yerləşdirə bilər.\n\nİstifadəçi paylaşdığı məzmunun qanuni olmasına və bu Şərtlərə uyğunluğuna görə məsuliyyət daşıyır."
        },

        {
          title: "Hüquqlar",

          placeholder: "İstifadəçi paylaşdığı məzmun üzərində zəruri hüquqlara malik olduğunu və həmin məzmunun üçüncü şəxslərin hüquqlarını pozmadığını təmin edir."
        },

        {
          title: "MatchX-ə verilən hüquq",

          placeholder: "İstifadəçi MatchX-ə təqdim etdiyi məzmunu Platformanın fəaliyyəti, nümayiş etdirilməsi, texniki emalı və xidmətlərin göstərilməsi məqsədilə istifadə etmək üçün qeyri-eksklüziv və qanunvericiliyin icazə verdiyi həddə istifadə hüququ verir."
        },

        {
          title: "Məzmunun silinməsi",

          placeholder: "MatchX bu Şərtlərə, qanunvericiliyə və ya Platformanın təhlükəsizlik tələblərinə uyğun olmayan məzmunu xəbərdarlıq etməklə və ya etmədən silə və ya məhdudlaşdıra bilər."
        }

      ],
    },

    {
      title: "KOMANDA VƏ TURNİRLƏR",

      subsections: [

        {
          title: "Komanda funksiyaları",

          placeholder: "İstifadəçilər MatchX-də komanda yaratmaq, komandaya qoşulmaq və ya komanda ilə bağlı digər funksiyalardan istifadə edə bilərlər."
        },

        {
          title: "Turnirlər",

          placeholder: "Turnirlərdə iştirak edən istifadəçilər müvafiq turnir qaydalarına və təşkilatçı tərəfindən müəyyən edilmiş şərtlərə də əməl etməlidirlər."
        },

        {
          title: "Təşkilatçı ilə münasibət",

          placeholder: "MatchX platforma və texnoloji imkanlar təqdim edə bilər və ayrıca razılaşma olmadıqda turnirin təşkilatçısı, iştirakçılar arasındakı münasibətlərin tərəfi və ya iştirakçı ödənişlərinin avtomatik alıcısı hesab edilmir."
        },

        {
          title: "Nəticələr",

          placeholder: "Turnir nəticələri, oyun məlumatları və statistik göstəricilər istifadəçilər və ya təşkilatçılar tərəfindən təqdim edilən məlumatlara və MatchX-in texniki sistemlərinə əsaslana bilər."
        }

      ],
    },

    {
      title: "ÖDƏNİŞLƏR",

      subsections: [

        {
          title: "Ödənişli xidmətlər",

          placeholder: "MatchX müəyyən funksiyaları, xidmətləri və ya digər imkanları ödənişli şəkildə təqdim edə bilər."
        },

        {
          title: "Qiymətlər",

          placeholder: "Ödənişli xidmətlərin qiyməti istifadəçiyə xidmətin alınmasından əvvəl və ya ödəniş mərhələsində təqdim edilir."
        },

        {
          title: "Ödəniş",

          placeholder: "İstifadəçi ödənişi MatchX tərəfindən təqdim edilən qanuni ödəniş vasitələri ilə həyata keçirir."
        },

        {
          title: "Geri ödəniş",

          placeholder: "Geri ödənişlərin mümkünlüyü konkret xidmətin xüsusiyyətindən, ödəniş şərtlərindən və tətbiq olunan qanunvericilikdən asılıdır."
        }

      ],
    },

    {
      title: "REKLAM",

      subsections: [

        {
          title: "Reklamların göstərilməsi",

          placeholder: "MatchX Platformada istifadəçilərə reklam və sponsorlu məzmun göstərə bilər."
        },

        {
          title: "Hədəflənmiş reklam",

          placeholder: "Qanunvericiliyin icazə verdiyi hallarda reklamlar istifadəçinin regionu, maraqları, Platformadakı fəaliyyəti və digər qanuni parametrlər əsasında hədəflənə bilər."
        },

        {
          title: "Reklamverənlə münasibət",

          placeholder: "MatchX-də reklamın göstərilməsi reklam edilən məhsul və ya xidmətin MatchX tərəfindən təsdiqlənməsi, tövsiyə edilməsi və ya keyfiyyətinə zəmanət verilməsi anlamına gəlmir."
        }

      ],
    },

    {
      title: "MƏXFİLİK",

      subsections: [

        {
          title: "Şəxsi məlumatlar",

          placeholder: "İstifadəçilərin şəxsi məlumatlarının toplanılması və işlənilməsi MatchX-in Məxfilik Siyasətinə və tətbiq olunan qanunvericiliyə uyğun həyata keçirilir."
        },

        {
          title: "Cookie-lər",

          placeholder: "Cookie və oxşar texnologiyaların istifadəsi ayrıca Cookie Siyasəti ilə tənzimlənir."
        },

        {
          title: "İstifadəçi hüquqları",

          placeholder: "İstifadəçi tətbiq olunan qanunvericiliyə uyğun olaraq şəxsi məlumatları ilə bağlı müvafiq hüquqlardan istifadə edə bilər."
        }

      ],
    },

    {
      title: "ƏQLİ MÜLKİYYƏT",

      subsections: [

        {
          title: "MatchX hüquqları",

          placeholder: "MatchX-in adı, loqosu, dizaynı, proqram təminatı, interfeysi, verilənlər bazaları və Platformaya məxsus digər materiallar üzərində hüquqlar MatchX-ə və ya müvafiq hüquq sahiblərinə məxsusdur."
        },

        {
          title: "İstifadə məhdudiyyəti",

          placeholder: "İstifadəçi MatchX-in əqli mülkiyyət obyektlərini icazəsiz kopyalaya, dəyişdirə, yaya, sata və ya kommersiya məqsədilə istifadə edə bilməz."
        }

      ],
    },

    {
      title: "ÜÇÜNCÜ TƏRƏF XİDMƏTLƏRİ",

      subsections: [

        {
          title: "Xarici xidmətlər",

          placeholder: "MatchX müəyyən funksiyalar üçün üçüncü tərəf xidmətlərindən istifadə edə və Platformada üçüncü tərəflərə məxsus keçidlər təqdim edə bilər."
        },

        {
          title: "Üçüncü tərəfin məsuliyyəti",

          placeholder: "Üçüncü tərəf xidmətlərinin məzmunu, fəaliyyəti və şərtləri həmin tərəflərin öz məsuliyyətindədir."
        }

      ],
    },

    {
      title: "MODERASİYA VƏ MƏHDUDİYYƏTLƏR",

      subsections: [

        {
          title: "Moderasiya",

          placeholder: "MatchX Platformada yerləşdirilən məzmunu və istifadəçi fəaliyyətlərini bu Şərtlərə, qanunvericiliyə və təhlükəsizlik tələblərinə uyğun olaraq nəzərdən keçirə və moderasiya edə bilər."
        },

        {
          title: "Məhdudiyyətlər",

          placeholder: "Şərtlərin pozulması halında MatchX xəbərdarlıq etmək, məzmunu silmək, müəyyən funksiyaları məhdudlaşdırmaq və ya hesabı müvəqqəti və ya daimi dayandırmaq hüququna malikdir."
        },

        {
          title: "Hüquqi bildirişlər",

          placeholder: "Qanunvericiliyin tələb etdiyi hallarda MatchX hüquq pozuntuları ilə bağlı məlumatları səlahiyyətli dövlət orqanlarına və ya digər hüquq sahiblərinə təqdim edə bilər."
        }

      ],
    },

    {
      title: "MƏSULİYYƏT",

      subsections: [

        {
          title: "Platformanın fəaliyyəti",

          placeholder: "MatchX Platformanın hər zaman fasiləsiz, təhlükəsiz və səhvsiz işləyəcəyinə zəmanət vermir."
        },

        {
          title: "İstifadəçi fəaliyyəti",

          placeholder: "İstifadəçi öz hesabı, Platformadakı fəaliyyəti və təqdim etdiyi məzmunla bağlı qanunvericiliyə və bu Şərtlərə uyğun məsuliyyət daşıyır."
        },

        {
          title: "Üçüncü tərəflər",

          placeholder: "MatchX istifadəçilər, təşkilatçılar, reklamverənlər və digər üçüncü şəxslər arasındakı münasibətlərdən irəli gələn öhdəliklərin tərəfi hesab edilmir, əgər ayrıca razılaşmada başqa hal nəzərdə tutulmayıbsa."
        },

        {
          title: "Məsuliyyətin məhdudlaşdırılması",

          placeholder: "Qanunvericiliyin icazə verdiyi maksimum həddə MatchX dolayı, təsadüfi və ya nəticə etibarilə yaranan zərərlərə görə məsuliyyət daşımır."
        }

      ],
    },

    {
      title: "HESABIN DAYANDIRILMASI",

      subsections: [

        {
          title: "İstifadəçi tərəfindən",

          placeholder: "İstifadəçi istənilən vaxt hesabını bağlamaq və MatchX xidmətlərindən istifadəni dayandırmaq hüququna malikdir."
        },

        {
          title: "MatchX tərəfindən",

          placeholder: "MatchX bu Şərtlərin ciddi və ya təkrar pozulması, qanunsuz fəaliyyət, təhlükəsizlik riski və ya digər əsaslarla hesabı müvəqqəti və ya daimi məhdudlaşdıra və ya bağlaya bilər."
        },

        {
          title: "Xitamdan sonra",

          placeholder: "Hesabın bağlanması xitamdan əvvəl yaranmış hüquq və öhdəliklərə, qanuni saxlama tələblərinə və mahiyyətinə görə qüvvədə qalmalı olan müddəalara təsir etmir."
        }

      ],
    },

    {
      title: "ŞƏRTLƏRİN DƏYİŞDİRİLMƏSİ",

      subsections: [

        {
          title: "Yenilənmələr",

          placeholder: "MatchX bu Şərtləri xidmətlərdə, qanunvericilikdə və ya Platformanın fəaliyyətində dəyişiklik olduqda yeniləyə bilər."
        },

        {
          title: "Qüvvəyə minmə",

          placeholder: "Yenilənmiş Şərtlər Platformada dərc edildiyi və ya istifadəçiyə bildirildiyi tarixdən etibarən tətbiq edilə bilər."
        },

        {
          title: "İstifadənin davamı",

          placeholder: "Dəyişikliklər qüvvəyə mindikdən sonra MatchX-dən istifadəni davam etdirmək yenilənmiş Şərtlərin qəbul edilməsi kimi qiymətləndirilə bilər."
        }

      ],
    },

    {
      title: "TƏTBİQ OLUNAN HÜQUQ",

      subsections: [

        {
          title: "Qanunvericilik",

          placeholder: "Bu Şərtlərlə tənzimlənməyən məsələlər Azərbaycan Respublikasının tətbiq olunan qanunvericiliyinə uyğun həll edilir."
        },

        {
          title: "Mübahisələr",

          placeholder: "MatchX və istifadəçi arasında yaranan mübahisələrin mümkün olduğu halda danışıqlar yolu ilə həll edilməsi nəzərdə tutulur. Mübahisə həll edilmədikdə tətbiq olunan qanunvericiliyə uyğun hüquqi qaydalardan istifadə edilə bilər."
        },

        {
          title: "Müddələrin etibarlılığı",

          placeholder: "Bu Şərtlərin hər hansı müddəasının etibarsız hesab edilməsi digər müddəaların qüvvəsinə təsir etmir."
        }

      ],
    },
    {
      title: "Əlaqə və kommunikasiya",
      placeholder: "MatchX ilə Təşkilatçılar arasında bu Razılaşma, Platformadan istifadə, ödənişlər, texniki məsələlər və digər əlaqəli məsələlərlə bağlı rəsmi kommunikasiya MatchX tərəfindən müəyyən edilmiş rəsmi əlaqə kanalları vasitəsilə həyata keçirilir.\n\nE-poçt: support@matchx.az\n\nŞirkətin tam hüquqi adı: MATCHX MMC\n\nVÖEN: 1203772091\n\nHüquqi ünvan: Bakı şəhəri, Xəzər rayonu, Albalıllqı qısıbısi, 215-ci Buzovna döngəsi, ev 12\n\nRəsmi veb-sayt: matchx.az\n\nMatchX tərəfindən Platformada və ya rəsmi əlaqə kanallarında elan edilmiş digər əlaqə vasitələri də rəsmi kommunikasiya vasitəsi kimi müəyyən edilə bilər.",

    },

    {
      title: "YEKUN MÜDDƏALAR",

      subsections: [

        {
          title: "Şərtlərin bütövlüyü",

          placeholder: "Bu Şərtlər MatchX ilə istifadəçi arasındakı Platformadan istifadə münasibətlərinə dair əsas qaydaları təşkil edir və digər tətbiq olunan hüquqi sənədlərlə birlikdə şərh edilir."
        },

        {
          title: "Qüvvədə qalma",

          placeholder: "Mahiyyətinə görə hesabın bağlanmasından və ya xidmətlərin dayandırılmasından sonra qüvvədə qalmalı olan müddəalar müvafiq hallarda qüvvədə qalmağa davam edir."
        }

      ],
    },

  ],

});

export const organizerAgreementDocument = createPlaceholderDocument({
  title: "Təşkilatçı Razılaşması",
  type: "organizer-agreement",
  path: "/legal/organizer-agreement",
  audience: "organizer",
  audienceLabel: "Tournament organizers",
  description: "Bu Təşkilatçı Razılaşması (“Razılaşma”) MatchX platformasından (“MatchX” və ya “Platforma”) turnirlərin yaradılması və idarə edilməsi məqsədilə istifadə edən şəxs (“Təşkilatçı”) arasında Platformadan istifadə şərtlərini, tərəflərin hüquq və öhdəliklərini müəyyən edir.Bu Razılaşma Platformada Təşkilatçı hesabının yaradılması və ya Platformanın Təşkilatçı funksiyalarından istifadə edilməsi ilə qəbul edilmiş hesab olunur.",
  sectionTitles: [
    {
      title: "Ümumi müddəalar",
      subsections: [
        {
          title: "Razılaşmanın məqsədi",
          placeholder: "Bu Razılaşmanın məqsədi MatchX platformasının Təşkilatçılara turnirlərin yaradılması, idarə edilməsi, iştirakçıların və komandaların idarə olunması, turnir nəticələrinin və digər əlaqəli məlumatların Platformada yerləşdirilməsi və idarə edilməsi üçün təqdim etdiyi texnoloji xidmətlərin istifadə şərtlərini müəyyən etməkdir.\n\nMatchX Təşkilatçıya Platformadan istifadə etmək üçün texnoloji infrastruktur və funksional imkanlar təqdim edir. Təşkilatçı isə Platformadan istifadə etməklə yaratdığı və idarə etdiyi turnirin təşkilinə, keçirilməsinə və turnirlə bağlı qəbul etdiyi qərarlara görə müstəqil şəkildə məsuliyyət daşıyır.\n\nBu Razılaşma MatchX ilə Təşkilatçı arasındakı hüquqi və kommersiya münasibətlərinin əsas şərtlərini müəyyən edir."
        }, {
          title: "Tətbiq sahəsi",
          placeholder: "Bu Razılaşma MatchX Platformasında turnir yaradan, turnir idarə edən və ya Təşkilatçı üçün nəzərdə tutulmuş digər funksiyalardan istifadə edən bütün Təşkilatçılara şamil edilir.\n\nTəşkilatçı Platformadan istifadə etməklə bu Razılaşmanın şərtləri ilə tanış olduğunu, həmin şərtləri qəbul etdiyini və onlara riayət etməyi öhdəsinə götürdüyünü təsdiq edir.\n\nTəşkilatçı tərəfindən yaradılan hər bir turnir üzrə əlavə qaydalar, ödəniş şərtləri və digər xüsusi şərtlər müəyyən edilə bilər. Belə xüsusi şərtlər bu Razılaşmanın müddəalarına zidd olmadıqda tətbiq edilir."
        }, {
          title: "MatchX-in rolu",
          placeholder: "MatchX turnirlərin təşkilatçısı, keçiricisi və ya turnirdə iştirak edən komandaların və şəxslərin nümayəndəsi deyil.\n\nMatchX Təşkilatçılara turnirlərin yaradılması və idarə edilməsi üçün texnoloji platforma və əlaqəli rəqəmsal xidmətlər təqdim edir.\n\nTurnirin keçirilməsi, oyunların təşkili, iştirakçıların seçilməsi və ya təsdiqlənməsi, turnir qaydalarının müəyyən edilməsi, oyun nəticələrinin düzgünlüyü, mükafatların təqdim edilməsi, iştirakçılardan iştirak haqqının alınması və turnirin faktiki təşkili ilə bağlı qərarlar Təşkilatçının məsuliyyətindədir.\n\nMatchX yalnız qanunvericilik, bu Razılaşma və Platformanın digər qaydaları ilə müəyyən edilmiş hallar istisna olmaqla, Təşkilatçının turnirlə bağlı müstəqil qərarlarının tərəfi hesab edilmir.\n\nMatchX-in Platformada turnir haqqında məlumatların yerləşdirilməsi və ya texniki imkanların təqdim edilməsi həmin turnirin MatchX tərəfindən təşkil edilməsi, təsdiqlənməsi və ya maliyyələşdirilməsi kimi qiymətləndirilmir."
        },
      ],
    },
    {
      title: "Təşkilatçı hesabı",
      subsections: [
        {
          title: "Təşkilatçı hesabının yaradılması",
          placeholder: "Təşkilatçı MatchX Platformasında hesab yaratmaq üçün Platforma tərəfindən tələb olunan məlumatları təqdim etməlidir.\n\nTəşkilatçı qeydiyyat zamanı tələb olunan məlumatları tam, düzgün və aktual şəkildə təqdim etməli və qeydiyyat prosesinin başa çatması üçün Platformanın müəyyən etdiyi təsdiq prosedurlarından keçməlidir.\n\nMatchX qanunvericiliyə, təhlükəsizlik tələblərinə və Platformanın daxili qaydalarına uyğun olaraq hesabın yaradılmasını təsdiqləməkdən imtina etmək və ya əlavə məlumat tələb etmək hüququna malikdir.\n\nTəşkilatçı hesabının yaradılması avtomatik olaraq MatchX tərəfindən konkret turnirin və ya Təşkilatçının fəaliyyətinin təsdiqlənməsi kimi şərh edilmir."
        }, {
          title: "Hesab məlumatlarının düzgünlüyü",
          placeholder: "Təşkilatçı MatchX-ə təqdim etdiyi bütün məlumatların doğru, tam və aktual olmasına görə məsuliyyət daşıyır.\n\nTəşkilatçı öz məlumatlarında dəyişiklik baş verdikdə həmin məlumatları mümkün qədər qısa müddətdə Platformada yeniləməlidir.\n\nTəqdim edilmiş məlumatların yanlış, natamam, köhnəlmiş və ya yanıltıcı olması nəticəsində yaranan məsuliyyət Təşkilatçının üzərinə düşür.\n\nMatchX təqdim edilmiş məlumatların etibarlılığının yoxlanılması məqsədilə Təşkilatçıdan əlavə məlumat və ya təsdiqedici sənədlər tələb edə bilər."
        }, {
          title: "Hesabın təhlükəsizliyi",
          placeholder: "Təşkilatçı hesabına giriş məlumatlarının və digər autentifikasiya vasitələrinin məxfiliyini qorumağa borcludur.\n\nTəşkilatçı hesabından istifadə etməklə həyata keçirilən əməliyyatlara görə, həmin əməliyyatların üçüncü şəxslər tərəfindən icazəsiz həyata keçirildiyini dərhal MatchX-ə bildirmədiyi hallar daxil olmaqla, məsuliyyət daşıyır.\n\nTəşkilatçı hesabının təhlükəsizliyinin pozulduğunu və ya hesabına icazəsiz giriş baş verdiyini ehtimal etdikdə dərhal MatchX-ə məlumat verməlidir.\n\nMatchX təhlükəsizlik məqsədləri ilə hesabın və ya müəyyən funksiyaların istifadəsini müvəqqəti məhdudlaşdıra bilər."
        }, {
          title: "Təşkilatçı səlahiyyətləri",
          placeholder: "Təşkilatçı Platformanın təqdim etdiyi funksional imkanlar çərçivəsində:\n\n • turnir yarada;\n • turnir məlumatlarını əlavə və dəyişdirə;\n • komandaları və iştirakçıları idarə edə;\n • turnir qaydalarını müəyyən edə;\n • oyun və turnir nəticələrini idarə edə;\n • turnirlə bağlı elan və məlumatları yerləşdirə;\n • Platformada Təşkilatçı üçün təqdim edilən digər funksiyalardan istifadə edə bilər.\n\nTəşkilatçının Platformadakı səlahiyyətlərindən istifadə edərək etdiyi hərəkətlər onun tərəfindən qəbul edilmiş qərarlar hesab olunur."
        },
      ],
    }, {
      title: "Turnirin yaradılması və idarə edilməsi",
      subsections: [
        {
          title: "Turnirin yaradılması",
          placeholder: "Təşkilatçı MatchX Platformasında turnir yaratmaq üçün Platformanın təqdim etdiyi funksiyalardan istifadə edə bilər.\n\nTurnirin yaradılması zamanı Təşkilatçı Platforma tərəfindən tələb olunan məlumatları daxil etməli və həmin məlumatların düzgünlüyünü təmin etməlidir.\n\nMatchX texniki, hüquqi, təhlükəsizlik və ya digər əsaslarla müəyyən turnirlərin yaradılmasına və ya yayımlanmasına məhdudiyyət tətbiq edə bilər."
        }, {
          title: "Turnir məlumatları",
          placeholder: "Təşkilatçı turnir haqqında Platformada yerləşdirdiyi məlumatların düzgün, tam və yanıltıcı olmamasını təmin etməlidir.Buraya, o cümlədən:\n • turnirin adı;\n • keçirilmə tarixi;\n • keçirilmə yeri;\n • turnirin formatı;\n • iştirak şərtləri;\n • iştirak haqqı;\n • mükafatlar;\n • turnir qaydaları;\n • oyun qaydaları;\n • qeydiyyat şərtləri;\n • iştirakçıların hüquq və öhdəlikləri;\n • digər mühüm məlumatlar\ndaxil ola bilər.Təşkilatçı iştirakçıların qərarına təsir edə biləcək məlumatları gizlətməməli və yanlış təqdim etməməlidir."
        }, {
          title: "Komandaların və iştirakçıların idarə edilməsi",
          placeholder: "Təşkilatçı turnirə qoşulan komandaların və iştirakçıların qəbul edilməsi, təsdiqlənməsi, turnirdən çıxarılması və digər idarəetmə tədbirlərini Platformanın təqdim etdiyi imkanlar çərçivəsində həyata keçirir.\n\nTəşkilatçı komandalar və iştirakçılarla bağlı qəbul etdiyi qərarların qanunvericiliyə, elan edilmiş turnir qaydalarına və Platformanın qaydalarına uyğun olmasını təmin etməlidir.\n\nMatchX texniki platforma kimi bu proseslərin həyata keçirilməsi üçün müvafiq funksiyalar təqdim edə bilər, lakin iştirakçılarla bağlı konkret idman və təşkilati qərarların qəbul edilməsinə görə məsuliyyət daşımır."
        }, {
          title: "Turnir qaydaları",
          placeholder: "Turnirin qaydaları Təşkilatçı tərəfindən müəyyən edilir və iştirakçılara əvvəlcədən aydın şəkildə təqdim edilməlidir.\n\nTurnir qaydaları tətbiq olunan qanunvericiliyə, ictimai qaydalara, Platformanın istifadə şərtlərinə və MatchX-in digər məcburi qaydalarına zidd olmamalıdır.\n\nTəşkilatçı turnir başladıqdan sonra iştirakçıların hüquq və öhdəliklərinə əhəmiyyətli təsir göstərən qaydaları onların razılığı və ya tətbiq olunan qaydalara uyğun əsas olmadan birtərəfli şəkildə dəyişdirməməlidir."
        }, {
          title: "Turnirin nəticələri və qərarlar",
          placeholder: "Turnir çərçivəsində oyun nəticələrinin, turnir cədvəlinin, komandaların sıralamasının, diskvalifikasiyaların və digər təşkilati qərarların düzgün daxil edilməsi və idarə edilməsi Təşkilatçının məsuliyyətindədir.\n\nTəşkilatçı Platformaya daxil etdiyi nəticələrin və məlumatların düzgünlüyünü təmin etməlidir.\n\nMatchX texniki səhvlərin, sistem nasazlıqlarının və ya digər texniki problemlərin aradan qaldırılması üçün ağlabatan tədbirlər görə bilər, lakin turnirin idman nəticələrinin müəyyən edilməsində Təşkilatçının yerinə keçmir."
        },
      ],
    }, {
      title: "Təşkilatçı ödənişləri",
      subsections: [
        {
          title: "MatchX xidmət haqqı",
          placeholder: "Təşkilatçı MatchX tərəfindən təqdim edilən ödənişli xidmətlərdən və ya funksiyalardan istifadə etdikdə, həmin xidmətlərə tətbiq olunan xidmət haqqını ödəməlidir.\nMatchX xidmət haqqını:\n • sabit məbləğ;\n • turnir üzrə ödəniş;\n • istifadə olunan funksiyaya görə ödəniş;\n • müəyyən faiz və ya komissiya;\n • digər qanuni hesablama modeli\nəsasında müəyyən edə bilər.\n\nTətbiq edilən xidmət haqqı Təşkilatçıya ödəniş edilməzdən əvvəl və ya xidmətin aktivləşdirilməsi zamanı müvafiq qaydada bildirilməlidir."
        }, {
          title: "Xidmət haqqının məbləği",
          placeholder: "MatchX-in tətbiq etdiyi xidmət haqqının məbləği və hesablanma qaydası Platformada, Təşkilatçı panelində və ya digər elektron formada Təşkilatçıya təqdim edilə bilər.\n \n Xidmət haqqının məbləği dəyişdirildikdə, dəyişikliklər gələcək əməliyyatlara tətbiq edilir, artıq tamamlanmış əməliyyatlara isə yalnız qanunvericilik və ya əvvəlcədən razılaşdırılmış şərtlər imkan verdikdə tətbiq oluna bilər.\n \n Əgər konkret xidmət üçün ayrıca qiymət və ya komissiya şərti müəyyən edilibsə, həmin xüsusi şərt tətbiq edilir."
        }, {
          title: "Ödəniş vaxtı",
          placeholder: "Təşkilatçı xidmət haqqını MatchX tərəfindən müəyyən edilmiş ödəniş üsulu və müddəti ərzində ödəməlidir.\n \nÖdəniş üsullarına bank kartı, bank köçürməsi, Platformada təqdim edilən digər elektron ödəniş vasitələri və ya tərəflər arasında razılaşdırılmış digər üsullar daxil ola bilər.\n \nÖdənişin uğurla həyata keçirilməməsi halında MatchX müvafiq xidmətin və ya funksiyanın istifadəsini məhdudlaşdıra bilər."
        }, {
          title: "Ödəniş edilmədikdə",
          placeholder: "Təşkilatçı ödənilməli xidmət haqqını müəyyən edilmiş müddətdə ödəmədikdə MatchX:\n • ödənişli funksiyaların istifadəsini məhdudlaşdıra;\n • yeni turnir yaradılmasını müvəqqəti dayandıra;\n • mövcud hesabın müəyyən funksiyalarını məhdudlaşdıra;\n • ödəniş borcunun aradan qaldırılmasını tələb edə;\n • qanunvericiliyə və bu Razılaşmaya uyğun digər tədbirlər görə bilər.\nMəhdudiyyət tətbiq edilməzdən əvvəl MatchX, texniki və ya təhlükəsizlik baxımından təxirəsalınmaz hal olmadıqda, Təşkilatçıya xəbərdarlıq edə bilər."
        },
      ],
    },
    {
      title: "Ödənişlər və Hesablaşmalar",
      subsections: [
        {
          title: "MatchX-ə edilən ödənişlər",
          placeholder: "Təşkilatçının MatchX-ə ödədiyi xidmət haqları MatchX tərəfindən göstərilən xidmətlərin və təqdim edilən funksiyaların dəyərini təşkil edir.\n\nTəşkilatçı MatchX-ə ödənilən xidmət haqqının turnir iştirakçılarından alınan iştirak haqqından hüquqi və iqtisadi baxımdan fərqli olduğunu qəbul edir.\n\nMatchX-ə ödənilən xidmət haqqı ilə iştirakçılardan alınan iştirak haqqı arasında hər hansı fərqin yaranması MatchX-in həmin iştirak haqqının sahibi olması anlamına gəlmir."
        },
        {
          title: "İştirakçı ödənişləri",
          placeholder: "Turnirin iştirak haqqının müəyyən edilməsi, iştirakçılardan və ya komandalardan ödənişlərin tələb edilməsi, qəbul edilməsi, uçotu, qaytarılması və bununla bağlı digər məsələlər, ayrıca olaraq MatchX tərəfindən ödəniş xidməti göstərilməsi və ya tərəflər arasında başqa razılaşma mövcud olmadığı halda, Təşkilatçının məsuliyyətindədir.\n\nTəşkilatçı tərəfindən iştirakçılardan alınan iştirak haqqı, mükafat fondu və ya turnirlə bağlı digər ödənişlər MatchX-in gəliri hesab edilmir.\n\nMatchX Platformanın texniki imkanlarını təqdim etməklə iştirakçı ilə Təşkilatçı arasındakı turnir münasibətinin tərəfi və ya iştirak haqqının alıcısı hesab edilmir, yalnız ayrıca müqavilə və ya xidmət şərtləri ilə başqa qayda müəyyən edildiyi hallar istisna olmaqla.\n\nİştirakçıların ödənişlərlə bağlı Təşkilatçı qarşısında olan tələbləri, o cümlədən iştirak haqqının qaytarılması, mükafatların ödənilməsi və turnirin ləğvi ilə bağlı maliyyə məsələləri, müvafiq hüquqi münasibətin xarakterindən asılı olaraq Təşkilatçı tərəfindən həll edilir."
        },
        {
          title: "Vergilər",
          placeholder: "Təşkilatçı öz fəaliyyətinin hüquqi formasına və tətbiq olunan qanunvericiliyə uyğun olaraq vergi, sosial sığorta və digər məcburi ödənişlərlə bağlı öhdəliklərini müstəqil şəkildə yerinə yetirməlidir.\n\nTəşkilatçının iştirakçılardan əldə etdiyi gəlirlər, iştirak haqları, sponsorluq və digər kommersiya gəlirləri üzrə vergi və digər qanuni öhdəliklər, qanunvericilikdə başqa hal nəzərdə tutulmadıqda, həmin gəlirin hüquqi alıcısı və müvafiq vergi öhdəliyinin subyekti olan şəxsin məsuliyyətindədir.\n\nMatchX-in Təşkilatçıya göstərdiyi xidmətlərə görə yaranan öz vergi öhdəlikləri MatchX tərəfindən ayrıca yerinə yetirilir.\n\nBu Razılaşmadakı heç bir müddəa tərəflərin qanunvericiliklə müəyyən edilmiş vergi öhdəliklərini dəyişdirmək və ya aradan qaldırmaq məqsədi daşımır."
        },
      ],
    }, {
      title: "Təşkilatçının məsuliyyətləri",
      subsections: [
        {
          title: "Dəqiq məlumatların təqdim edilməsi",
          placeholder: "Təşkilatçı MatchX-ə, Platformaya və turnir iştirakçılarına təqdim etdiyi məlumatların doğru, tam, aktual və yanıltıcı olmamasını təmin etməlidir.\n\n Təşkilatçı bilərəkdən yanlış məlumat, saxta sənəd və ya iştirakçıları yanıltmağa səbəb ola biləcək məlumat təqdim etməməlidir."
        },
        {
          title: "Turnirin keçirilməsi",
          placeholder: "Turnirin elan edilmiş tarixdə, yerdə, formatda və qaydalara uyğun şəkildə keçirilməsinin təmin edilməsi Təşkilatçının məsuliyyətindədir.\n\n Təşkilatçı turnirin keçirilməsi üçün zəruri olan təşkilati, inzibati və praktiki tədbirləri müstəqil şəkildə həyata keçirir.\n\n Turnirin keçirilməməsi, təxirə salınması, ləğv edilməsi və ya elan edilmiş şərtlərdən fərqli keçirilməsi ilə bağlı iştirakçılara məlumat verilməsi və qanunvericiliyə uyğun tədbirlərin görülməsi Təşkilatçının məsuliyyətindədir."
        },
        {
          title: "İştirakçılar qarşısında məsuliyyət",
          placeholder: "Təşkilatçı ilə turnir iştirakçıları, komandalar və digər şəxslər arasında yaranan hüquqi, maliyyə və təşkilati münasibətlərə görə Təşkilatçı məsuliyyət daşıyır.\n\nBura, o cümlədən:\n\n• iştirak haqqı;\n • turnirin keçirilməsi;\n • oyunların təşkili;\n • mükafatların verilməsi;\n • iştirakçıların turnirə qəbul edilməsi;\n • diskvalifikasiya;\n • turnir qaydalarının tətbiqi;\n • ödənişlərin qaytarılması;\n • iştirakçıların şikayətləri\n ilə bağlı məsələlər daxil ola bilər.\n\n MatchX-in Platforma kimi çıxış etməsi onu Təşkilatçının iştirakçılar qarşısındakı təşkilati və maliyyə öhdəliklərinin avtomatik olaraq tərəfinə çevirmir."
        },
        {
          title: "Qanunlara və qaydalara riayət",
          placeholder: "Təşkilatçı öz fəaliyyəti zamanı Azərbaycan Respublikasının tətbiq olunan qanunvericiliyinə, Platformanın istifadə şərtlərinə, bu Razılaşmaya və MatchX tərəfindən müəyyən edilmiş digər məcburi qaydalara riayət etməlidir.\n\n Təşkilatçı qanunla qadağan edilmiş fəaliyyət, saxtakarlıq, manipulyasiya, yanıltıcı məlumat, icazəsiz mərc və ya digər qanunsuz fəaliyyət üçün MatchX Platformasından istifadə etməməlidir.\n\n Təşkilatçı turnirin keçirilməsi zamanı üçüncü şəxslərin hüquqlarının pozulmamasını təmin etməlidir."
        },
      ],
    },
    {
      title: "Məhdudlaşdırma və müqaviləyə xitam",
      subsections: [
        {
          title: "Hesabın məhdudlaşdırılması",
          placeholder: "MatchX aşağıdakı hallarda Təşkilatçının hesabını və ya Platformanın müəyyən funksiyalarından istifadə imkanını müvəqqəti məhdudlaşdıra bilər:\n\n • bu Razılaşmanın pozulması;\n • Platformanın digər qaydalarının pozulması;\n • yanlış və ya yanıltıcı məlumat təqdim edilməsi;\n • ödəniş öhdəliklərinin yerinə yetirilməməsi;\n • təhlükəsizlik riskinin yaranması;\n • hesabdan icazəsiz istifadə şübhəsi;\n • qanunvericiliyin pozulması şübhəsi;\n • digər istifadəçilərin və ya Platformanın təhlükəsizliyinə risk yaranması.\n\nMəhdudiyyətin müddəti və əhatə dairəsi pozuntunun xarakterinə və risk səviyyəsinə uyğun müəyyən edilə bilər."
        },
        {
          title: "Hesabın dayandırılması",
          placeholder: "MatchX aşağıdakı hallarda Təşkilatçının hesabını dayandıra və ya bağlaya bilər:\n\n • ciddi və ya təkrar qayda pozuntusu;\n • saxtakarlıq və ya saxtakarlıq şübhəsi;\n • MatchX-in texniki sistemlərinə və ya təhlükəsizliyinə qəsdən müdaxilə;\n • ödəniş öhdəliklərinin ciddi və ya təkrar pozulması;\n • Platformanın qanunsuz məqsədlər üçün istifadəsi;\n • üçüncü şəxslərin hüquqlarının ciddi şəkildə pozulması;\n • qanunvericiliyin tələblərinə zidd fəaliyyət;\n • Təşkilatçının Platformadan istifadəsinin MatchX və ya digər istifadəçilər üçün ciddi risk yaratması.\n\nQanunvericilik və təhlükəsizlik baxımından təxirəsalınmaz tədbir tələb edən hallar istisna olmaqla, MatchX mümkün olduqda Təşkilatçıya müvafiq xəbərdarlıq və ya izahat vermək imkanı təqdim edə bilər."
        },
        {
          title: "Razılaşmaya xitam",
          placeholder: "Təşkilatçı istənilən vaxt MatchX Platformasından istifadəni dayandırmaqla və hesabının bağlanmasını tələb etməklə bu Razılaşmaya xitam verilməsini tələb edə bilər.\n\nMatchX də bu Razılaşmaya qanunvericiliyə, bu Razılaşmanın şərtlərinə və tətbiq olunan xidmət qaydalarına uyğun olaraq xitam verə bilər.\n\nRazılaşmaya xitam verilməsi xitam tarixindən əvvəl yaranmış ödəniş, məsuliyyət, kompensasiya və digər hüquqi öhdəlikləri avtomatik olaraq aradan qaldırmır."
        },
        {
          title: "Xitamdan sonra öhdəliklər",
          placeholder: "Razılaşmaya xitam verildikdən sonra:\n\n • Təşkilatçının MatchX-ə ödənilməmiş borcları qüvvədə qalır;\n • xitamdan əvvəl yaranmış hüquq və öhdəliklər saxlanılır;\n • qanunvericilik və ya bu Razılaşmanın mahiyyəti etibarilə qüvvədə qalmalı olan müddəalar qüvvədə qalmaqda davam edir;\n • Təşkilatçının iştirakçılar qarşısında yaranmış öhdəlikləri, müvafiq hüquqi münasibətin xarakterindən asılı olaraq, qüvvədə qala bilər.\n\nHesabın bağlanması Təşkilatçının turnir iştirakçıları qarşısında əvvəlcədən yaranmış maliyyə və digər öhdəliklərini aradan qaldırmır."
        },
      ],
    },
    {
      title: "Əlaqə və kommunikasiya",
      placeholder: "MatchX ilə Təşkilatçılar arasında bu Razılaşma, Platformadan istifadə, ödənişlər, texniki məsələlər və digər əlaqəli məsələlərlə bağlı rəsmi kommunikasiya MatchX tərəfindən müəyyən edilmiş rəsmi əlaqə kanalları vasitəsilə həyata keçirilir.\n\nE-poçt: support@matchx.az\n\nŞirkətin tam hüquqi adı: MATCHX MMC\n\nVÖEN: 1203772091\n\nHüquqi ünvan: Bakı şəhəri, Xəzər rayonu, Albalıllqı qısıbısi, 215-ci Buzovna döngəsi, ev 12\n\nRəsmi veb-sayt: matchx.az\n\nMatchX tərəfindən Platformada və ya rəsmi əlaqə kanallarında elan edilmiş digər əlaqə vasitələri də rəsmi kommunikasiya vasitəsi kimi müəyyən edilə bilər.",

    },
    {
      title: "Yekun Müddəalar",
      placeholder: "Təşkilatçı Platformada hesab yaratmaqla və ya Təşkilatçı funksiyalarından istifadə etməklə bu Razılaşmanın şərtlərini oxuduğunu, başa düşdüyünü və qəbul etdiyini təsdiq edir.\n\nBu Razılaşmanın hər hansı müddəasının etibarsız və ya hüquqi qüvvədən düşmüş hesab edilməsi digər müddəaların etibarlılığına təsir etmir.\n\nMatchX bu Razılaşmaya dəyişikliklər edə bilər. Dəyişikliklər Platformada dərc edildiyi və ya Təşkilatçıya elektron qaydada bildirildiyi tarixdən etibarən tətbiq oluna bilər. Təşkilatçı dəyişikliklərlə razı olmadıqda Platformadan istifadəni dayandıra bilər.\n\nBu Razılaşma ilə tənzimlənməyən məsələlər Azərbaycan Respublikasının tətbiq olunan qanunvericiliyinə uyğun həll edilir."
    }
  ],
});

export const advertisingTermsDocument = createPlaceholderDocument({
  title: "Reklam Şərtləri",
  type: "advertising-terms",
  path: "/legal/advertising-terms",
  audience: "advertiser",
  audienceLabel: "Advertisers",
  description: "Bu Reklam Şərtləri (“Şərtlər”) MatchX platforması (“MatchX”, “Platforma” və ya “Xidmət”) vasitəsilə reklam yerləşdirən və ya MatchX-in reklam xidmətlərindən istifadə edən fiziki və ya hüquqi şəxslərlə (“Reklamverən”) MatchX arasındakı hüquqi münasibətləri tənzimləyir.\n\nReklamverən reklam kampaniyası yaratmaqla, reklam yerləşdirmə sifarişi verməklə, reklam xidmətindən istifadə etməklə və ya Platformada reklam üçün nəzərdə tutulmuş digər funksiyalardan istifadə etməklə bu Şərtləri qəbul edir.\n\n Bu Şərtlər MatchX-in digər istifadə şərtləri, məxfilik siyasəti və Platformada tətbiq edilən digər qaydalarla birlikdə tətbiq olunur.",
  sectionTitles: [
    {
      title: "Ümumi müddəalar",
      subsections: [
        {
          title: "Şərtlərin məqsədi",
          placeholder: "Bu Şərtlərin məqsədi MatchX tərəfindən Reklamverənlərə təqdim edilən reklam xidmətlərindən istifadə qaydalarını, reklam kampaniyalarının yaradılması və idarə edilməsi şərtlərini, ödəniş münasibətlərini, Reklamverənin öhdəliklərini və tərəflərin hüquq və məsuliyyətlərini müəyyən etməkdir.\n\nMatchX Reklamverənlərə Platformanın istifadəçilərinə müxtəlif reklam və tanıtım məzmunlarının göstərilməsi üçün texnoloji imkanlar təqdim edə bilər."
        }, {
          title: "MatchX-in reklam xidmətində rolu",
          placeholder: "MatchX Reklamverən üçün reklam yerləşdirmə və reklam kampaniyasının idarə edilməsi imkanlarını təqdim edən texnoloji platformadır.\n\nMatchX Reklamverənin təqdim etdiyi məhsul, xidmət, biznes, tədbir və ya digər təklifin satıcısı, distribütoru, nümayəndəsi və ya tərəfdaşı hesab edilmir.\n\nReklamın Platformada yayımlanması MatchX tərəfindən reklam edilən məhsul və ya xidmətin təsdiqlənməsi, tövsiyə edilməsi və ya zəmanət verilməsi kimi qiymətləndirilmir."
        }, {
          title: "Şərtlərin tətbiqi",
          placeholder: "Bu Şərtlər MatchX-in reklam xidmətlərindən istifadə edən bütün Reklamverənlərə şamil edilir.\n\n Reklamverən tərəfindən ayrıca sifariş, kampaniya parametrləri və ya digər xüsusi şərtlər müəyyən edilə bilər.Belə xüsusi şərtlər bu Şərtlərlə ziddiyyət təşkil etmədiyi halda tətbiq edilir."
        }, {
          title: "Reklam xidmətlərinin dəyişdirilməsi",
          placeholder: "MatchX reklam xidmətlərinin formatını, yerləşdirmə imkanlarını, texniki xüsusiyyətlərini, reklam inventarını və digər funksiyalarını dəyişdirmək, yeniləmək və ya müəyyən reklam formatlarını dayandırmaq hüququna malikdir.\n\nBelə dəyişikliklər mövcud kampaniyaya əhəmiyyətli təsir göstərdikdə MatchX mümkün olduğu halda Reklamverənə müvafiq məlumat təqdim edə bilər."
        },
      ],
    },
    {
      title: "Reklam Xidmətləri",
      subsections: [
        {
          title: "Reklam xidmətlərinin təqdim edilməsi",
          placeholder: "MatchX Platformanın imkanlarından asılı olaraq Reklamverənə aşağıdakı və ya oxşar reklam imkanlarını təqdim edə bilər:\n\n • banner reklamları;\n • tətbiqdaxili reklamlar;\n • sponsorlu məzmun;\n • turnir və ya tədbir sponsorluğu;\n • tanıtım elanları;\n • xüsusi reklam kampaniyaları;\n • digər rəqəmsal reklam formatları.\n\nKonkret reklam formatları və yerləşdirmə imkanları Platformada Reklamverənə təqdim edilir."
        }, {
          title: "Reklam yerləşdirmə",
          placeholder: "Reklamın Platformada yerləşdirilməsi MatchX-in texniki imkanları, reklam inventarı, təhlükəsizlik tələbləri və bu Şərtlərə uyğunluq əsasında həyata keçirilir.\n\nReklamverən tərəfindən kampaniya yaradılması reklamın avtomatik olaraq yayımlanmasına zəmanət vermir.\n\nMatchX reklamı nəzərdən keçirmək, təsdiqləmək, dəyişiklik tələb etmək və ya yayımlamaqdan imtina etmək hüququna malikdir."
        }, {
          title: "Hədəfləmə",
          placeholder: "MatchX reklam xidmətlərində yaş qrupu, coğrafi ərazi, maraq sahələri, Platforma daxilində davranış və digər qanuni hədəfləmə parametrlərindən istifadə edə bilər.\n\nHədəfləmə imkanlarının mövcudluğu və dəqiqliyi Platformanın texniki imkanlarından və tətbiq olunan qanunvericilikdən asılıdır.\n\nMatchX konkret istifadəçinin reklamı görəcəyinə və ya müəyyən auditoriyanın kampaniyaya mütləq çatacağına zəmanət vermir."
        }, {
          title: "Reklam yerləşdirmə mühiti",
          placeholder: "Reklamın hansı Platforma bölməsində, hansı formatda və hansı texniki şərtlərlə göstəriləcəyi MatchX tərəfindən müəyyən edilə bilər.\n\n MatchX texniki, təhlükəsizlik, istifadəçi təcrübəsi və digər qanuni səbəblərlə reklamın yerləşdirilmə formasını dəyişə bilər."
        },
      ],
    },
    {
      title: "Reklamverənin Məsuliyyətləri",
      subsections: [
        {
          title: "Təqdim edilən məlumatların düzgünlüyü",
          placeholder: "Reklamverən MatchX-ə təqdim etdiyi bütün məlumatların doğru, tam, aktual və yanıltıcı olmamasını təmin etməlidir.\n\nReklamda göstərilən məhsul, xidmət, qiymət, endirim, kampaniya müddəti, əlaqə məlumatları və digər məlumatların düzgünlüyünə Reklamverən məsuliyyət daşıyır."
        }, {
          title: "Reklam edilən məhsul və xidmət",
          placeholder: "Reklamverən reklam etdiyi məhsul və ya xidmətin qanuni şəkildə təklif edilməsinə, satılmasına və ya təqdim edilməsinə görə məsuliyyət daşıyır.\n\nReklamverən MatchX-dən qanunla qadağan edilmiş və ya məhdudlaşdırılmış məhsul və xidmətlərin reklamı üçün istifadə etməməlidir."
        }, {
          title: "Lisenziya və icazələr",
          placeholder: "Reklamverən reklam etdiyi fəaliyyət üçün tələb olunan lisenziya, icazə, sertifikat və digər hüquqi tələblərə əməl etməlidir.\n\nMatchX tələb etdikdə Reklamverən reklam edilən fəaliyyət üzrə müvafiq hüquqi əsasları və təsdiqedici məlumatları təqdim etməlidir."
        }, {
          title: "Reklamın qanuniliyi",
          placeholder: "Reklamverən reklam kampaniyasının tətbiq olunan qanunvericiliyə uyğun olmasını təmin etməlidir.\n\nReklamverən ayrı-seçkilik yaradan, aldadıcı, saxta, təhqiredici, qanunsuz və ya üçüncü şəxslərin hüquqlarını pozan reklam məzmunundan istifadə etməməlidir."
        }, {
          title: "İstifadəçi ilə münasibətlər",
          placeholder: "Reklam vasitəsilə istifadəçiyə təqdim edilən məhsul və ya xidmətlə bağlı satış, sifariş, çatdırılma, geri qaytarma, zəmanət, müştəri xidməti və digər kommersiya münasibətlərinə görə Reklamverən məsuliyyət daşıyır.\n\nMatchX reklamın yayımlanması səbəbilə Reklamverənlə istifadəçi arasında yaranan kommersiya münasibətinin tərəfi hesab edilmir."
        },
      ],
    },
    {
      title: "Reklam Məzmunu",
      subsections: [
        {
          title: "Reklam materiallarının təqdim edilməsi",
          placeholder: "Reklamverən reklam kampaniyası üçün tələb olunan mətn, şəkil, video, loqo, marka adı, keçid və digər materialları MatchX-in müəyyən etdiyi texniki tələblərə uyğun şəkildə təqdim etməlidir.\n\nReklamverən təqdim etdiyi materialların düzgünlüyünə və istifadəyə hüququnun olmasına zəmanət verir."
        }, {
          title: "Qadağan edilmiş məzmun",
          placeholder: "MatchX Platformasında aşağıdakı məzmunların reklamına icazə verilməyə bilər:\n\n • qanunsuz məhsul və xidmətlər;\n • saxta və ya yanıltıcı məhsul və xidmətlər;\n • saxtakarlıq və ya dələduzluqla əlaqəli təkliflər;\n • qanunla qadağan edilmiş fəaliyyətlər;\n • ayrı-seçkilik və ya nifrətə təşviq edən məzmun;\n • zorakılığı təşviq edən məzmun;\n • üçüncü şəxslərin hüquqlarını pozan məzmun;\n • zərərli proqram təminatına və ya təhlükəli mənbələrə yönləndirən məzmun;\n • istifadəçiləri aldatmağa yönəlmiş məzmun;\n • MatchX-in təhlükəsizlik və ya reputasiya baxımından yolverilməz hesab etdiyi digər məzmunlar.\n\nMəhsul və xidmət kateqoriyasından asılı olaraq əlavə məhdudiyyətlər tətbiq edilə bilər."
        }, {
          title: "Üçüncü şəxslərin hüquqları",
          placeholder: "Reklamverən təqdim etdiyi reklam materiallarının müəlliflik hüququ, əmtəə nişanı, kommersiya adı, şəxsi toxunulmazlıq və digər üçüncü şəxs hüquqlarını pozmamasına görə məsuliyyət daşıyır.\n\nÜçüncü şəxs tərəfindən reklam materialı ilə bağlı MatchX-ə tələb irəli sürüldükdə MatchX həmin reklamı müvəqqəti dayandıra və Reklamverəndən məsələni həll etməsini tələb edə bilər."
        }, {
          title: "Reklamın yoxlanılması",
          placeholder: "MatchX reklam materiallarını avtomatik sistemlər və ya insan tərəfindən yoxlaya bilər.\n\nReklamın MatchX tərəfindən təsdiqlənməsi həmin reklamda göstərilən məlumatların MatchX tərəfindən müstəqil şəkildə təsdiqləndiyi və ya reklam edilən məhsulun keyfiyyətinə zəmanət verildiyi anlamına gəlmir."
        }, {
          title: "Xarici keçidlər",
          placeholder: "Reklamın üçüncü tərəfin veb-saytına, tətbiqinə və ya digər xarici resursa keçid verməsi halında həmin resursun məzmununa, təhlükəsizliyinə, məhsul və xidmətlərinə görə Reklamverən məsuliyyət daşıyır.\n\nMatchX xarici resursların məzmununa və fəaliyyətinə nəzarət etmir və onların mövcudluğuna və təhlükəsizliyinə zəmanət vermir."
        },
      ],
    },
    {
      title: "Ödənişlər və Hesablaşmalar",
      subsections: [
        {
          title: "Reklam xidmətinin qiyməti",
          placeholder: "Reklam xidmətlərinin qiyməti reklam formatına, kampaniyanın müddətinə, göstərilmə sayına, klik sayına, auditoriyaya, yerləşdirmə növünə və ya MatchX tərəfindən müəyyən edilmiş digər hesablama modelinə əsasən müəyyən edilə bilər.\n\nTətbiq olunan qiymət və hesablanma qaydası kampaniya yaradılarkən və ya sifariş zamanı Reklamverənə təqdim edilir."
        }, {
          title: "Ödəniş üsulları",
          placeholder: "Reklam xidmətləri üçün ödəniş MatchX tərəfindən təqdim edilən ödəniş üsulları vasitəsilə həyata keçirilir.\n\nÖdəniş üsullarına bank kartı, bank köçürməsi və Platformada təqdim edilən digər qanuni elektron ödəniş vasitələri daxil ola bilər."
        }, {
          title: "Ödənişin həyata keçirilməməsi",
          placeholder: "Reklamverənin ödənişi həyata keçirilmədikdə və ya ödəniş uğursuz olduqda MatchX reklam kampaniyasını aktivləşdirməmək, dayandırmaq və ya hesabın reklam funksiyalarını məhdudlaşdırmaq hüququna malikdir."
        }, {
          title: "Vergilər",
          placeholder: "Reklam xidmətləri ilə bağlı MatchX-in öz qanuni vergi öhdəlikləri MatchX tərəfindən yerinə yetirilir.\n\nReklamverən isə öz fəaliyyətindən, reklam etdiyi məhsul və xidmətlərdən və həmin fəaliyyət üzrə əldə etdiyi gəlirlərdən irəli gələn vergi və digər qanuni öhdəlikləri müstəqil şəkildə yerinə yetirməlidir.\n\nBu Şərtlərdə heç bir müddəa tərəflərin qanunvericiliklə müəyyən edilmiş vergi öhdəliklərini dəyişdirmək və ya aradan qaldırmaq məqsədi daşımır."
        },
      ],
    },
    {
      title: "Reklam Kampaniyaları",
      subsections: [
        {
          title: "Kampaniyanın yaradılması",
          placeholder: "Reklamverən Platformada reklam kampaniyası yaradarkən kampaniyanın müddətini, büdcəsini, reklam materiallarını, hədəf auditoriyasını və digər parametrləri müəyyən edə bilər.\n\nKampaniyanın aktivləşdirilməsi MatchX-in reklam təsdiqi və texniki imkanlarından asılıdır."
        }, {
          title: "Büdcə",
          placeholder: "Reklamverən kampaniya üçün müəyyən edilmiş büdcə çərçivəsində reklam xidmətlərindən istifadə edir.\n\nMatchX tərəfindən tətbiq edilən reklam modelindən asılı olaraq büdcə göstərilmə, klik, müddət və ya digər ölçü vahidi əsasında istifadə edilə bilər."
        }, {
          title: "Kampaniyanın müddəti",
          placeholder: "Kampaniyanın başlanma və bitmə tarixi Reklamverən tərəfindən müəyyən edilə və ya MatchX ilə ayrıca razılaşdırıla bilər.\n\nMatchX texniki və ya hüquqi səbəblərlə kampaniyanın müəyyən hissəsini və ya bütövlükdə kampaniyanı dayandıra bilər."
        }, {
          title: "Kampaniyanın performansı",
          placeholder: "MatchX reklam kampaniyasının konkret sayda baxış, klik, istifadəçi, satış, qeydiyyat, gəlir və ya digər nəticə yaradacağına zəmanət vermir.\n\nReklam nəticələri auditoriyanın davranışından, reklam məzmunundan, bazar şəraitindən, texniki amillərdən və digər xarici faktorlardan asılı ola bilər."
        },
      ],
    },
    {
      title: "Ləğv etmə və geri Ödənişlər",
      subsections: [
        {
          title: "Reklam büdcəsinin artırılması",
          placeholder: "Reklamverən reklam kampaniyası yaratmazdan əvvəl və ya kampaniya davam etdiyi müddətdə MatchX hesabına müəyyən məbləğdə reklam büdcəsi əlavə edir (“Reklam Büdcəsi”).\n\nReklamverənin hesabına əlavə etdiyi məbləğ reklam xidmətlərindən istifadə üçün nəzərdə tutulur və həmin məbləğ Reklamverənə nağd və ya digər formada geri qaytarılmır.\n\nReklam Büdcəsi reklamların göstərilməsi, kliklərin, nümayişlərin və ya tətbiq olunan digər reklam ölçü vahidlərinin hesablanması üçün istifadə edilir."
        }, {
          title: "Reklamların davam etməsi",
          placeholder: "Reklam kampaniyası Reklam Büdcəsində kifayət qədər vəsait qaldığı müddətdə davam edə bilər.\n\nReklamların göstərilməsi aşağıdakı hallardan biri baş verənədək davam edir:\n\n •Reklam Büdcəsi tam istifadə edilir;\n •Reklamverən reklamı və ya kampaniyanı dayandırır;\n •MatchX reklamı və ya kampaniyanı dayandırır;\n •kampaniyanın əvvəlcədən müəyyən edilmiş müddəti başa çatır;\n •bu Şərtlərə və ya tətbiq olunan qanunvericiliyə əsasən reklamın yayımlanması dayandırılır.\n\nReklam Büdcəsinin tam istifadə edilməməsi Reklamverənə həmin məbləğin geri qaytarılması hüququ vermir."
        }, {
          title: "Qalan Reklam Büdcəsindən istifadə",
          placeholder: "Reklam kampaniyası Reklamverən və ya MatchX tərəfindən dayandırıldıqda və ya kampaniya başa çatdıqda Reklamverənin hesabında istifadə edilməmiş Reklam Büdcəsi qala bilər.\n\nReklamverən hesabında qalan istifadə edilməmiş Reklam Büdcəsindən yeni reklam kampaniyası yaratmaq və ya mövcud reklam kampaniyasını davam etdirmək üçün istifadə edə bilər.\n\nQalan Reklam Büdcəsi yalnız MatchX-in reklam xidmətlərindən istifadə məqsədilə tətbiq edilir və Reklamverənə geri qaytarılmır, başqa hesaba köçürülmür və nağdlaşdırıla bilməz."
        }, {
          title: "Geri ödənişin istisnaları",
          placeholder: "Reklam Büdcəsi üzrə geri ödəniş nəzərdə tutulmur.\n\nBununla belə, aşağıdakı hallarda MatchX öz mülahizəsinə əsasən və ya tətbiq olunan qanunvericiliyin tələbinə uyğun olaraq düzəliş və ya geri ödəniş həyata keçirə bilər:\n\n •eyni məbləğin texniki səhv nəticəsində bir neçə dəfə tutulması;\n •MatchX-in texniki səhvi nəticəsində Reklamverənin hesabından düzgün olmayan məbləğin tutulması;\n •ödəniş provayderi və ya bank tərəfindən təsdiqlənmiş texniki əməliyyat xətası;\n •tətbiq olunan qanunvericiliyin geri ödənişi məcburi etdiyi hallar.\n\nBu hallar istisna olmaqla, Reklamverənin reklamı dayandırması, kampaniyanın gözlənilən nəticəni verməməsi, Reklam Büdcəsinin tam istifadə edilməməsi və ya reklam kampaniyasından istifadə etməməsi geri ödəniş üçün əsas hesab edilmir."
        }, {
          title: "Ödəniş səhvləri",
          placeholder: "Təkrar ödəniş, texniki səhv və ya Reklamverənin nəzarətindən kənar texniki səbəbdən artıq tutulmuş məbləğ müəyyən edildikdə MatchX müvafiq düzəlişi həyata keçirə bilər.\n\nBelə düzəliş mümkün olduqda artıq tutulmuş məbləğin Reklamverənin hesabındakı Reklam Büdcəsinə əlavə edilməsi və ya tətbiq olunan qaydalara uyğun digər üsulla həyata keçirilə bilər."
        },
      ],
    },
    {
      title: "Reklamın dayandırılması və Hesabın Məhdudlaşdırılması",
      subsections: [
        {
          title: "Reklamın dayandırılması",
          placeholder: "MatchX aşağıdakı hallarda reklamı dərhal və ya müvəqqəti olaraq dayandıra bilər:\n\n •bu Şərtlərin pozulması;\n •reklam məzmununun qanunsuz olması;\n •üçüncü şəxsin hüquqlarının pozulması;\n •reklamın yanıltıcı olması;\n •təhlükəsizlik riski;\n •ödənişin həyata keçirilməməsi;\n •reklam edilən məhsul və ya xidmətlə bağlı hüquqi risk;\n •MatchX istifadəçilərinin təhlükəsizliyinə və ya Platformanın fəaliyyətinə risk;\n •tətbiq olunan qanunvericiliyin tələbi."
        }, {
          title: "Reklamın rədd edilməsi",
          placeholder: "MatchX reklamı yayımlamazdan əvvəl rədd edə bilər.\n\nReklamın rədd edilməsi MatchX-in Reklamverənə qarşı ümumi xidmət öhdəliyini pozması kimi qiymətləndirilmir, əgər rədd etmə bu Şərtlərə, qanunvericiliyə, təhlükəsizlik tələblərinə və ya MatchX -in reklam siyasətinə əsaslanırsa."
        }, {
          title: "Hesabın məhdudlaşdırılması",
          placeholder: "Reklamverənin təkrar və ya ciddi qayda pozuntusu halında MatchX həmin Reklamverənin reklam funksiyalarını və ya hesabını müvəqqəti və ya daimi məhdudlaşdıra bilər."
        }, {
          title: "Qanunvericiliklə bağlı tədbirlər",
          placeholder: "MatchX qanunvericiliyin tələb etdiyi hallarda reklam məlumatlarını müvafiq dövlət orqanlarına və ya digər səlahiyyətli qurumlara təqdim edə bilər."
        },
      ],
    },
    {
      title: "Reklam nəticələri və məhsuliyyətin məhdudlaşdırılması",
      subsections: [
        {
          title: "Reklam nəticələrinə zəmanət verilməməsi",
          placeholder: "MatchX reklam kampaniyasının müəyyən sayda:\n\n •baxış;\n •klik;\n •istifadəçi;\n •qeydiyyat;\n •satış;\n •sifariş;\n •gəlir;\n •dönüşüm\n\nyaradacağına zəmanət vermir.\n\nReklam nəticələri proqnoz xarakterli ola bilər və faktiki nəticələr fərqlənə bilər."
        }, {
          title: "Platformanın fasiləsiz fəaliyyəti",
          placeholder: "MatchX Platformanın fasiləsiz və səhvsiz fəaliyyətinə tam zəmanət vermir.\n\nTexniki xidmət, yenilənmə, server nasazlığı, internet bağlantısı, kiberhücum, üçüncü tərəf xidmətləri və digər səbəblər reklam kampaniyasının göstərilməsinə təsir edə bilər."
        }, {
          title: "Reklamverənin məsuliyyəti",
          placeholder: "Reklamverənin təqdim etdiyi reklam materialı, məhsul, xidmət, kommersiya təklifi və ya reklam fəaliyyəti ilə bağlı üçüncü şəxslər tərəfindən tələb irəli sürüldükdə və bu tələb Reklamverənin hərəkəti və ya təqdim etdiyi materialdan irəli gəldikdə, Reklamverən həmin məsələ ilə bağlı məsuliyyət daşıyır.\n\nReklamverən MatchX-in qanuni hüquqlarını qorumaq üçün ağlabatan şəkildə tələb olunan məlumat və sənədləri təqdim etməlidir."
        }, {
          title: "Qanunvericiliklə bağlı tədbirlər",
          placeholder: "MatchX qanunvericiliyin tələb etdiyi hallarda reklam məlumatlarını müvafiq dövlət orqanlarına və ya digər səlahiyyətli qurumlara təqdim edə bilər."
        },
      ],
    },
    {
      title: "ƏQLİ MÜLKİYYƏT VƏ REKLAM MATERİALLARI",
      subsections: [
        {
          title: "Reklamverənin hüquqları",
          placeholder: "Reklamverən tərəfindən MatchX-ə təqdim edilən reklam materiallarına dair əqli mülkiyyət hüquqları, qanunvericilikdə və ya ayrıca razılaşmada başqa hal nəzərdə tutulmadıqda, Reklamverənə və ya müvafiq hüquq sahibinə məxsus olaraq qalır."
        }, {
          title: "MatchX-ə verilən istifadə hüququ",
          placeholder: "Reklamverən MatchX-ə təqdim etdiyi reklam materiallarını reklam kampaniyasının həyata keçirilməsi məqsədilə Platformada istifadə etmək, texniki baxımdan emal etmək, ölçüsünü və formatını dəyişmək və nümayiş etdirmək üçün qeyri-eksklüziv, ödənişsiz və kampaniya müddəti ilə məhdudlaşdırılmış istifadə hüququ verir.\n\nBu hüquq reklam kampaniyasının həyata keçirilməsi üçün zəruri olan texniki əməliyyatlarla məhdudlaşır."
        }, {
          title: "Hüquqların pozulması",
          placeholder: "Reklamverən təqdim etdiyi materiallardan istifadə etmək üçün bütün zəruri hüquqlara və icazələrə malik olduğunu təsdiq edir.\n\nÜçüncü şəxsin hüquqlarının pozulması ilə bağlı tələb yarandıqda Reklamverən məsələni həll etmək və MatchX-ə qanunvericiliyə uyğun şəkildə zəruri dəstək göstərmək öhdəliyi daşıyır."
        },
      ],
    },
    {
      title: "MÜDDƏT VƏ XİTAM",
      subsections: [
        {
          title: "Şərtlərin qüvvəyə minməsi",
          placeholder: "Bu Şərtlər Reklamverənin MatchX reklam xidmətlərindən istifadə etməsi ilə qüvvəyə minir və tərəflər arasındakı reklam xidmətləri davam etdiyi müddətdə tətbiq edilir."
        }, {
          title: "Reklamverən tərəfindən xitam",
          placeholder: "Reklamverən aktiv reklam kampaniyalarını dayandırmaqla və reklam xidmətlərindən istifadəni dayandırmaqla gələcək reklam xidmətlərinin istifadəsinə xitam verə bilər.\n\nXitamdan əvvəl yaranmış ödəniş və digər öhdəliklər qüvvədə qalır."
        }, {
          title: "MatchX tərəfindən xitam",
          placeholder: "MatchX bu Şərtləri pozan, qanunsuz fəaliyyət göstərən və ya Platformanın təhlükəsizliyinə risk yaradan Reklamverənin reklam xidmətlərinə çıxışını dayandıra və bu Şərtlərə xitam verə bilər."
        }, {
          title: "Xitamdan sonra",
          placeholder: "Xitam reklam xidmətlərinin gələcək istifadəsini dayandırır, lakin xitamdan əvvəl yaranmış ödəniş, məsuliyyət, əqli mülkiyyət, mübahisələrin həlli və mahiyyətinə görə xitamdan sonra da qüvvədə qalmalı olan digər müddəalara təsir etmir."
        },
      ],
    },
    {
      title: "Əlaqə və kommunikasiya",
      placeholder: "MatchX ilə Təşkilatçılar arasında bu Razılaşma, Platformadan istifadə, ödənişlər, texniki məsələlər və digər əlaqəli məsələlərlə bağlı rəsmi kommunikasiya MatchX tərəfindən müəyyən edilmiş rəsmi əlaqə kanalları vasitəsilə həyata keçirilir.\n\nE-poçt: support@matchx.az\n\nŞirkətin tam hüquqi adı: MATCHX MMC\n\nVÖEN: 1203772091\n\nHüquqi ünvan: Bakı şəhəri, Xəzər rayonu, Albalıllqı qısıbısi, 215-ci Buzovna döngəsi, ev 12\n\nRəsmi veb-sayt: matchx.az\n\nMatchX tərəfindən Platformada və ya rəsmi əlaqə kanallarında elan edilmiş digər əlaqə vasitələri də rəsmi kommunikasiya vasitəsi kimi müəyyən edilə bilər.",

    },
    {
      title: "Yekun Müddəalar",
      placeholder: "Reklamverən reklam xidmətlərindən istifadə etməklə bu Şərtləri oxuduğunu, başa düşdüyünü və qəbul etdiyini təsdiq edir.\n\nBu Şərtlərin hər hansı müddəasının etibarsız və ya hüquqi qüvvədən düşmüş hesab edilməsi digər müddəaların etibarlılığına təsir etmir.\n\nMatchX bu Şərtlərə dəyişiklik etmək hüququna malikdir. Dəyişikliklər Platformada dərc edildiyi və ya Reklamverənə elektron qaydada bildirildiyi tarixdən etibarən tətbiq edilə bilər.\n\nReklamverən dəyişdirilmiş Şərtlərlə razı olmadıqda reklam xidmətlərindən istifadəni dayandıra bilər.\n\nBu Şərtlərlə tənzimlənməyən məsələlər Azərbaycan Respublikasının tətbiq olunan qanunvericiliyinə uyğun həll edilir."
    }
  ],
});

export const cookiePolicyDocument = createPlaceholderDocument({
  title: "MatchX Cookie Siyasəti",
  type: "cookie-policy",
  path: "/legal/cookie-policy",
  audience: "visitor",
  audienceLabel: "Website visitors / users",
  description: "Bu Cookie Siyasəti (“Siyasət”) MatchX platforması, veb-saytı, mobil tətbiqləri və MatchX tərəfindən təqdim edilən digər rəqəmsal xidmətlərdən (“MatchX”, “Platforma” və ya “Xidmət”) istifadə zamanı cookie-lərin, local storage texnologiyalarının, cihaz identifikatorlarının və digər oxşar texnologiyaların necə istifadə edildiyini izah edir.\n\nBu Siyasət MatchX-in Məxfilik Siyasəti ilə birlikdə tətbiq edilir və şəxsi məlumatların toplanması, istifadəsi, saxlanılması və qorunması ilə bağlı ümumi qaydaları tamamlayır.\n\nMatchX veb-sayt və tətbiq funksiyalarının düzgün işləməsini təmin etmək, təhlükəsizliyi qorumaq, istifadəçi təcrübəsini yaxşılaşdırmaq, xidmətlərin istifadəsini təhlil etmək və qanunvericiliyin yol verdiyi hallarda reklam və marketinq fəaliyyətlərini həyata keçirmək məqsədilə cookie və oxşar texnologiyalardan istifadə edə bilər.",
  sectionTitles: [
    {
      title: "ÜMUMİ MÜDDƏALAR",
      subsections: [
        {
          title: "Siyasətin məqsədi",
          placeholder: "Bu Siyasətin məqsədi MatchX tərəfindən istifadə edilən cookie-lər və oxşar texnologiyalar haqqında istifadəçilərə aydın və şəffaf məlumat verməkdir.\n\nBu Siyasət aşağıdakı məsələləri izah edir:\n\n • hansı cookie və oxşar texnologiyalardan istifadə edilə biləcəyi;\n • həmin texnologiyaların hansı məqsədlərlə istifadə edilməsi;\n • zəruri və seçimdən asılı texnologiyalar arasındakı fərq;\n • üçüncü tərəf xidmətlərinin istifadəsi;\n • istifadəçinin seçimlərini necə idarə edə bilməsi;\n • cookie-lər vasitəsilə toplanan məlumatların Məxfilik Siyasəti ilə əlaqəsi."
        }, {
          title: "Tətbiq sahəsi",
          placeholder: "Bu Siyasət MatchX-in veb-saytlarında, mobil tətbiqlərində və cookie və ya oxşar texnologiyaların istifadə edildiyi digər rəqəmsal xidmətlərində tətbiq edilə bilər.\n\nMüəyyən xidmət və ya funksiyalar üçün əlavə məlumatlandırma və ya ayrıca razılıq tələb oluna bilər."
        }, {
          title: "Məxfilik Siyasəti ilə əlaqə",
          placeholder: "Cookie və oxşar texnologiyalar vasitəsilə əldə edilən məlumat şəxsi məlumat hesab edilə bildikdə həmin məlumatların işlənilməsi MatchX-in Məxfilik Siyasətinə uyğun həyata keçirilir.\n\nBu Siyasət cookie və oxşar texnologiyaların istifadəsini izah edir, şəxsi məlumatların işlənilməsi ilə bağlı ümumi qaydalar isə Məxfilik Siyasətində müəyyən edilir."
        },
      ],
    },
    {
      title: "COOKIE VƏ OXŞAR TEXNOLOGİYALAR NƏDİR",
      subsections: [
        {
          title: "Cookie nədir",
          placeholder: "Cookie istifadəçi veb-saytı ziyarət etdikdə onun cihazında saxlanıla bilən kiçik məlumat faylıdır.\n\nCookie-lər veb-saytın istifadəçini tanımasına, müəyyən parametrləri yadda saxlamasına, sessiyanın davam etdirilməsinə və xidmətlərin düzgün işləməsinə imkan verə bilər."
        }, {
          title: "Sessiya və davamlı cookie-lər",
          placeholder: "MatchX müxtəlif müddət ərzində fəaliyyət göstərən cookie-lərdən istifadə edə bilər.\n\nSessiya cookie-ləri istifadəçinin brauzer sessiyası başa çatdıqda silinə bilər.\n\nDavamlı cookie-lər isə müəyyən müddət ərzində cihazda saxlanıla və sonrakı ziyarətlər zamanı istifadə edilə bilər."
        }, {
          title: "Oxşar texnologiyalar",
          placeholder: "MatchX cookie-lərlə yanaşı aşağıdakı və ya oxşar texnologiyalardan istifadə edə bilər:\n\n • local storage;\n • session storage;\n • SDK-lar;\n • device identifiers;\n • advertising identifiers;\n • analytics identifiers;\n • pixel və tracking texnologiyaları;\n • tətbiq daxilində istifadə olunan digər texniki identifikatorlar.\n\nBu Siyasətdə “cookie” ifadəsi kontekstdən asılı olaraq bu texnologiyaları da əhatə edə bilər."
        },
      ],
    },
    {
      title: "MATCHX COOKIE-LƏRDƏN NECƏ İSTİFADƏ EDİR",
      placeholder: "MatchX cookie və oxşar texnologiyalardan aşağıdakı məqsədlərlə istifadə edə bilər:\n\n • istifadəçinin hesabına daxil olmasını təmin etmək;\n • autentifikasiya sessiyasını qorumaq;\n • təhlükəsizliyi təmin etmək;\n • istifadəçi seçimlərini yadda saxlamaq;\n • Platformanın funksiyalarını düzgün işlətmək;\n • Platformanın performansını ölçmək;\n • texniki problemləri müəyyən etmək;\n • istifadəçi davranışı və xidmət istifadəsini təhlil etmək;\n • istifadəçi təcrübəsini yaxşılaşdırmaq;\n • reklam kampaniyalarının effektivliyini ölçmək;\n • qanunvericiliyin və istifadəçi seçimlərinin icazə verdiyi hallarda fərdiləşdirilmiş reklam və marketinq fəaliyyəti həyata keçirmək.\n\nİstifadə edilən texnologiyanın konkret məqsədi onun növündən və MatchX-də aktiv olan funksiyalardan asılı ola bilər."
    },
    {
      title: "COOKIE VƏ TEXNOLOGİYALARIN NÖVLƏRİ",
      placeholder: "MatchX tərəfindən istifadə edilə bilən cookie və oxşar texnologiyalar funksiyasına görə aşağıdakı kateqoriyalara bölünə bilər.",
      subsections: [
        {
          title: "Zəruri texnologiyalar",
          placeholder: "Bu texnologiyalar Platformanın əsas funksiyalarının işləməsi üçün tələb oluna bilər.\n\nMəsələn:\n\n • giriş sessiyasının qorunması;\n • autentifikasiya;\n • təhlükəsizlik;\n • sessiyanın idarə edilməsi;\n • istifadəçi seçimlərinin texniki olaraq saxlanılması;\n • yük balanslaşdırılması;\n • saxtakarlıq və sui-istifadənin qarşısının alınması.\n\nBu texnologiyaların deaktiv edilməsi Platformanın müəyyən funksiyalarının düzgün işləməməsinə səbəb ola bilər."
        }, {
          title: "Funksional texnologiyalar",
          placeholder: "Bu texnologiyalar istifadəçinin seçimlərini və üstünlüklərini yadda saxlamaq və daha rahat istifadə təcrübəsi təqdim etmək üçün istifadə edilə bilər.\n\nMəsələn:\n\n • dil seçimi;\n • region;\n • interfeys parametrləri;\n • digər istifadəçi seçimləri."
        }, {
          title: "Analitika texnologiyaları",
          placeholder: "Bu texnologiyalar MatchX-in xidmətlərdən necə istifadə edildiyini başa düşməsinə kömək edə bilər.\n\nMəsələn, MatchX aşağıdakı məlumatları təhlil edə bilər:\n\n\n • səhifəyə və ya ekrana baxış;\n • funksiyadan istifadə;\n • sessiyanın müddəti;\n • texniki səhvlər;\n • istifadəçi axını;\n • cihaz və brauzer haqqında texniki məlumatlar.\n\nBu məlumatlar Platformanın performansını və istifadəçi təcrübəsini yaxşılaşdırmaq üçün istifadə edilə bilər."
        }, {
          title: "Reklam və marketinq texnologiyaları",
          placeholder: "MatchX qanunvericiliyin və istifadəçi seçimlərinin icazə verdiyi hallarda reklam və marketinq məqsədləri üçün cookie və oxşar texnologiyalardan istifadə edə bilər.\n\nBu texnologiyalar:\n\n • reklamın göstərilməsi;\n • reklam kampaniyasının ölçülməsi;\n • reklamın effektivliyinin qiymətləndirilməsi;\n • istifadəçiyə daha uyğun reklamların təqdim edilməsi;\n • reklam tezliyinin idarə edilməsi;\n • dönüşümlərin ölçülməsi\n\nməqsədləri üçün istifadə edilə bilər.\n\nReklam texnologiyalarının istifadəsi tətbiq olunan hüquqi tələblərə və istifadəçinin seçimlərinə uyğun həyata keçirilir."
        },
      ],
    },
    {
      title: "ZƏRURİ TEXNOLOGİYALAR",
      subsections: [
        {
          title: "Təyinatı",
          placeholder: "Zəruri cookie və oxşar texnologiyalar xidmətlərin təhlükəsiz və düzgün işləməsi üçün istifadə edilir.\n\nBunlara aşağıdakılar daxil ola bilər:\n\n\n • autentifikasiya;\n • sessiyanın idarə edilməsi;\n • təhlükəsizlik;\n • yük balanslaşdırılması;\n • saxtakarlığın qarşısının alınması;\n • icazəsiz fəaliyyətin müəyyən edilməsi;\n • məlumat itkisi və sessiya pozuntularının qarşısının alınması."
        }, {
          title: "Razılıq",
          placeholder: "Qanunvericiliyin icazə verdiyi hallarda ciddi şəkildə zəruri texnologiyalar ayrıca razılıq tələb etmədən istifadə edilə bilər.\N\NRazılıq tələb olunan texnologiyalar isə yalnız müvafiq razılıq alındıqdan sonra aktivləşdirilir."
        }, {
          title: "Deaktiv etmənin nəticəsi",
          placeholder: "Zəruri texnologiyaların deaktiv edilməsi giriş, hesab, təhlükəsizlik və digər əsas funksiyaların işləməməsinə və ya məlumatların düzgün sinxronlaşdırılmamasına səbəb ola bilər."
        },
      ],
    },
    {
      title: "FUNKSİONAL, ANALİTİKA VƏ PERFORMANS TEXNOLOGİYALARI",
      subsections: [
        {
          title: "Funksional texnologiyalar",
          placeholder: "Bu texnologiyalar istifadəçi seçimlərini yadda saxlamaq və daha rahat istifadə təcrübəsi təqdim etmək üçün istifadə edilə bilər."
        }, {
          title: "Analitika məqsədləri",
          placeholder: "MatchX analitika texnologiyalarından aşağıdakı məqsədlərlə istifadə edə bilər:\n\n• səhifə və ekran baxışlarını ölçmək;\n• funksiyalardan istifadəni təhlil etmək;\n• sessiya müddətini ölçmək;\n• texniki səhvləri müəyyən etmək;\n• istifadəçi axınını təhlil etmək;\n• yeni funksiyaları qiymətləndirmək;\n• xidmətlərin performansını yaxşılaşdırmaq."
        }, {
          title: "Məlumatların forması",
          placeholder: "Mümkün olduğu hallarda analitika məlumatları ümumiləşdirilmiş və ya statistik formada istifadə edilir. Lakin texniki zərurət olduqda müəyyən məlumatlar cihaz, sessiya və ya hesabla əlaqələndirilə bilər."
        }, {
          title: "Razılıq",
          placeholder: "Analitika texnologiyalarının istifadəsi üçün qanunvericiliyin tələb etdiyi hallarda əvvəlcədən istifadəçi razılığı alınır."
        },
      ],
    },
    {
      title: "REKLAM VƏ MARKETİNQ TEXNOLOGİYALARI",
      subsections: [
        {
          title: "İstifadə məqsədləri",
          placeholder: "Reklam və marketinq texnologiyaları aşağıdakı məqsədlərlə istifadə edilə bilər:\n\n • reklamların göstərilməsi;\n • reklam tezliyinin idarə edilməsi;\n • reklam kampaniyalarının ölçülməsi;\n • klik və dönüşümlərin izlənilməsi;\n • reklam effektivliyinin qiymətləndirilməsi;\n • qanunvericiliyin icazə verdiyi hallarda fərdiləşdirilmiş reklam."
        }, {
          title: "Razılıq və hüquqi əsas",
          placeholder: "Fərdiləşdirilmiş reklam və digər seçimdən asılı reklam texnologiyaları yalnız tətbiq olunan qanunvericiliyə və istifadəçinin seçimlərinə uyğun istifadə edilir.\N\NTələb olunan hallarda əvvəlcədən açıq və məlumatlandırılmış razılıq alınır."
        }, {
          title: "Reklam tərəfdaşları",
          placeholder: "MatchX reklam və ölçmə xidmətləri üçün üçüncü tərəf xidmət təminatçılarından istifadə edə bilər. Bu tərəflər yalnız müqavilə, hüquqi əsas və tətbiq olunan razılıq tələbləri çərçivəsində məlumat emal edə bilərlər."
        },
      ],
    },
    {
      title: "MOBİL TƏTBİQ VƏ CİHAZ MƏLUMATLARI",
      subsections: [
        {
          title: "Mobil tətbiq texnologiyaları",
          placeholder: "Mobil tətbiqlərdə cookie-lərlə oxşar funksiyaları yerinə yetirən SDK, local storage, tətbiqdaxili identifikatorlar və digər texnologiyalardan istifadə edilə bilər."
        }, {
          title: "Cihaz məlumatları",
          placeholder: "MatchX təhlükəsizlik, texniki dəstək, analitika və xidmətlərin işləməsi üçün aşağıdakı məlumatları emal edə bilər:\n\n • cihaz modeli;\n • əməliyyat sistemi;\n • tətbiq versiyası;\n • dil və region;\n • şəbəkə və texniki məlumatlar;\n • cihaz və tətbiq identifikatorları."
        }, {
          title: "Reklam identifikatorları",
          placeholder: "Reklam xidmətlərindən istifadə edildikdə mobil cihazın reklam identifikatorları tətbiq olunan qanunvericiliyə və platforma qaydalarına uyğun emal edilə bilər.\n\nİstifadəçi bu seçimləri cihazın əməliyyat sistemi və məxfilik parametrləri vasitəsilə idarə edə bilər."
        },
      ],
    },
    {
      title: "ÜÇÜNCÜ TƏRƏF XİDMƏTLƏRİ VƏ MƏLUMAT ÖTÜRÜLMƏSİ",
      subsections: [
        {
          title: "Üçüncü tərəf xidmətləri",
          placeholder: "MatchX funksionallıq, təhlükəsizlik, analitika, reklam, ödəniş, texniki dəstək və digər xidmətlər üçün üçüncü tərəf təminatçılardan istifadə edə bilər."
        }, {
          title: "Üçüncü tərəf siyasətləri",
          placeholder: "Üçüncü tərəflərin öz məxfilik siyasətləri və xidmət şərtləri ola bilər. MatchX həmin tərəflərin müstəqil siyasətlərinə tam nəzarət etmir."
        },
        {
          title: "Xarici keçidlər",
          placeholder: "MatchX Platformasında üçüncü tərəf veb-saytlarına keçidlər ola bilər. Bu keçidlərə daxil olduqda həmin tərəflərin cookie və məxfilik qaydaları tətbiq oluna bilər."
        },
      ],
    },
    {
      title: "MƏXFİLİK VƏ İSTİFADƏÇİ HÜQUQLARI",
      subsections: [
        {
          title: "Şəxsi məlumatların emalı",
          placeholder: "Cookie və oxşar texnologiyalar vasitəsilə əldə edilən məlumat konkret istifadəçi ilə əlaqələndirilə bildikdə şəxsi məlumat hesab edilə bilər.\n\nBelə məlumatların emalı MatchX-in Məxfilik Siyasətinə və tətbiq olunan qanunvericiliyə uyğun həyata keçirilir."
        }, {
          title: "Hüquqi əsas",
          placeholder: "Emalın hüquqi əsası məqsəddən asılı olaraq aşağıdakılardan biri ola bilər:\n\n • xidmətin göstərilməsi üçün zərurət;\n • qanuni öhdəliyin yerinə yetirilməsi;\n • MatchX-in qanuni marağı;\n • istifadəçinin razılığı;\n • tətbiq olunan digər hüquqi əsaslar."
        },
        {
          title: "İstifadəçi hüquqları",
          placeholder: "İstifadəçi tətbiq olunan qanunvericiliyə uyğun olaraq şəxsi məlumatlarına çıxış, düzəliş, silinmə, emalın məhdudlaşdırılması, etiraz, məlumatların daşınması və razılığın geri götürülməsi kimi hüquqlara malik ola bilər.\n\nBu hüquqların həyata keçirilməsi qaydası Məxfilik Siyasətində göstərilir."
        },
      ],
    },
    {
      title: "SİYASƏTDƏ DƏYİŞİKLİKLƏR",
      placeholder: "MatchX bu Siyasəti texnologiyalarda, xidmətlərdə, hüquqi tələblərdə və ya məlumat emalı qaydalarında dəyişiklik olduqda yeniləyə bilər.\n\nYenilənmiş Siyasət Platformada dərc edildiyi və ya sənəddə göstərilən tarixdən qüvvəyə minir.\n\nƏhəmiyyətli dəyişikliklər olduqda MatchX qanunvericiliyin tələb etdiyi hallarda istifadəçiləri əlavə məlumatlandıra və ya yenidən razılıq ala bilər."
    },
    {
      title: "Əlaqə və kommunikasiya",
      placeholder: "MatchX ilə Təşkilatçılar arasında bu Razılaşma, Platformadan istifadə, ödənişlər, texniki məsələlər və digər əlaqəli məsələlərlə bağlı rəsmi kommunikasiya MatchX tərəfindən müəyyən edilmiş rəsmi əlaqə kanalları vasitəsilə həyata keçirilir.\n\nE-poçt: support@matchx.az\n\nŞirkətin tam hüquqi adı: MATCHX MMC\n\nVÖEN: 1203772091\n\nHüquqi ünvan: Bakı şəhəri, Xəzər rayonu, Albalıllqı qısıbısi, 215-ci Buzovna döngəsi, ev 12\n\nRəsmi veb-sayt: matchx.az\n\nMatchX tərəfindən Platformada və ya rəsmi əlaqə kanallarında elan edilmiş digər əlaqə vasitələri də rəsmi kommunikasiya vasitəsi kimi müəyyən edilə bilər.",

    },
    {
      title: "Yekun Müddəalar",
      placeholder: "Bu Siyasət MatchX-in cookie və oxşar texnologiyalardan istifadə qaydalarını müəyyən edir və Məxfilik Siyasətini tamamlayır.\n\nBu Siyasətin hər hansı müddəasının etibarsız hesab edilməsi digər müddəaların qüvvəsinə təsir etmir.\n\nBu Siyasətlə tənzimlənməyən məsələlər Azərbaycan Respublikasının tətbiq olunan qanunvericiliyinə və MatchX-in digər hüquqi sənədlərinə uyğun həll edilir."
    }
  ],
});

export const tournamentRulesDocument = createPlaceholderDocument({

  title: "Turnir qaydaları",

  type: "tournament-rules",

  path: "/legal/tournament-rules",

  audience: "participant",

  audienceLabel: "Turnir iştirakçıları",

  description: "MatchX platformasında keçirilən turnirlərdə iştirak edən şəxslərin riayət etməli olduğu qaydaları, iştirak şərtlərini, komanda və oyun tələblərini, oyun zamanı davranış prinsiplərini, nəticələrin müəyyən edilməsi qaydalarını, mübahisələrin həlli prosedurunu, qayda pozuntularına görə tətbiq edilə biləcək intizam tədbirlərini və diskvalifikasiya əsaslarını müəyyən edən hüquqi sənəddir. Bu Qaydalar turnir iştirakçılarının ədalətli, təhlükəsiz və nizamlı şəkildə iştirakını təmin etmək məqsədi daşıyır və müvafiq turnirin xüsusi qaydaları, təşkilatçı tərəfindən müəyyən edilmiş şərtlər və MatchX-in digər tətbiq olunan hüquqi sənədləri ilə birlikdə tətbiq edilir.",

  sectionTitles: [

    {
      title: "ÜMUMİ QAYDALAR",

      subsections: [

        {
          title: "Məqsəd",

          placeholder: "Bu Qaydaların məqsədi MatchX platformasında keçirilən turnirlərdə iştirak qaydalarını müəyyən etmək, iştirakçılar arasında ədalətli rəqabəti təmin etmək və turnirlərin təhlükəsiz və nizamlı şəkildə keçirilməsinə şərait yaratmaqdır.\n\nBütün iştirakçılar turnirə qoşulmaqla bu Qaydaları, müvafiq turnirin xüsusi şərtlərini və MatchX-in tətbiq olunan digər hüquqi sənədlərini qəbul etmiş hesab olunurlar."
        },

        {
          title: "Tətbiq sahəsi",

          placeholder: "Bu Qaydalar MatchX platformasında keçirilən və ya MatchX vasitəsilə idarə olunan turnirlərdə iştirak edən bütün iştirakçılara, komanda üzvlərinə və müvafiq hallarda komanda kapitanlarına tətbiq edilir.\n\nKonkret turnir üçün əlavə və ya xüsusi qaydalar müəyyən edilərsə, həmin qaydalar yalnız müvafiq turnir çərçivəsində tətbiq edilir."
        },

        {
          title: "Xüsusi qaydalar",

          placeholder: "Hər bir turnirin formatı, iştirak şərtləri, oyun sistemi, tarixləri, mərhələləri, komanda sayı və digər xüsusiyyətləri ayrıca müəyyən edilə bilər.\n\nTurnir üçün xüsusi qaydalar bu ümumi Qaydaları tamamlayır və iştirakçıların həmin turnirə qoşulmazdan əvvəl onlarla tanış olması tələb olunur."
        },

        {
          title: "Ədalətli oyun",

          placeholder: "İştirakçılar bütün oyunlarda dürüstlük, idman prinsipləri və ədalətli rəqabət qaydalarına riayət etməlidirlər.\n\nAşağıdakı hallar yolverilməz hesab edilir:\n • Oyunun nəticəsini qəsdən dəyişdirmək və ya razılaşdırmaq;\n • Digər iştirakçıları aldatmaq və ya yanıltmaq;\n • Turnir sistemindən və ya texniki imkanlardan sui-istifadə etmək;\n • Saxta məlumat təqdim etmək;\n • Digər iştirakçıların turnirdə normal iştirakına mane olmaq."
        }

      ],
    },

    {
      title: "TURNİRƏ İŞTİRAK",

      subsections: [

        {
          title: "İştirak şərtləri",

          placeholder: "Turnirdə iştirak üçün istifadəçidən MatchX hesabının olması, müəyyən yaş tələblərinə cavab verməsi, komandanın tərkibində olması və ya turnir üçün müəyyən edilmiş digər şərtləri yerinə yetirməsi tələb oluna bilər.\n\nİştirakçı qeydiyyat zamanı təqdim etdiyi məlumatların doğru və aktual olmasına görə məsuliyyət daşıyır."
        },

        {
          title: "Qeydiyyat",

          placeholder: "Turnirdə iştirak üçün qeydiyyat tələb olunduğu halda iştirakçı müəyyən edilmiş müddət ərzində qeydiyyatdan keçməlidir.\n\nYanlış, natamam və ya saxta məlumatlarla aparılmış qeydiyyat etibarsız hesab edilə və iştirak məhdudlaşdırıla bilər."
        },

        {
          title: "İştirakın təsdiqi",

          placeholder: "Turnirə qeydiyyatdan keçmək avtomatik olaraq iştirakın təsdiq edilməsi anlamına gəlməyə bilər. Təşkilatçı və ya MatchX tərəfindən müəyyən edilmiş təsdiq, yoxlama və uyğunluq prosedurları tətbiq edilə bilər."
        },

        {
          title: "İştirakdan imtina",

          placeholder: "İştirakçı turnir başlamazdan əvvəl iştirakdan imtina edə bilər, əgər müvafiq turnirin xüsusi qaydalarında başqa müddəa nəzərdə tutulmayıbsa.\n\nİştirakdan imtina ilə bağlı mümkün ödəniş və geri qaytarma məsələləri ayrıca tətbiq olunan ödəniş şərtlərinə və təşkilatçı ilə iştirakçı arasındakı münasibətə uyğun müəyyən edilir."
        },

        {
          title: "İştirakçı məlumatları",

          placeholder: "Turnirin təşkili və idarə olunması üçün iştirakçı haqqında ad, istifadəçi adı, komanda məlumatları, oyun statistikaları və digər zəruri məlumatlar istifadə edilə bilər.\n\nŞəxsi məlumatların toplanılması və işlənilməsi MatchX-in Məxfilik Siyasətinə və tətbiq olunan qanunvericiliyə uyğun həyata keçirilir."
        }

      ],
    },

    {
      title: "KOMANDA QAYDALARI",

      subsections: [

        {
          title: "Komanda tərkibi",

          placeholder: "Komandaların minimum və maksimum oyunçu sayı, ehtiyat oyunçuların sayı və digər tərkib tələbləri konkret turnirin qaydaları ilə müəyyən edilə bilər.\n\nİştirakçı yalnız qaydalara uyğun şəkildə komandaya daxil edilə bilər."
        },

        {
          title: "Komanda məlumatları",

          placeholder: "Komanda adı, loqosu, oyunçu siyahısı və digər təqdim olunan məlumatlar doğru və qanuni olmalıdır.\n\nBaşqa komandanı, klub və ya şəxsi təqlid edən, hüquqları pozan və ya yanıltıcı məlumatların istifadəsinə yol verilmir."
        },

        {
          title: "Oyunçu uyğunluğu",

          placeholder: "Turnirin xüsusi qaydalarında oyunçuların yaşına, qeydiyyat statusuna, komanda mənsubiyyətinə və ya digər meyarlara dair tələblər müəyyən edilə bilər.\n\nUyğun olmayan oyunçunun oyunda iştirak etdiyinin müəyyən edilməsi nəticənin ləğvinə, oyunun texniki məğlubiyyətlə nəticələnməsinə və ya digər intizam tədbirlərinə səbəb ola bilər."
        },

        {
          title: "Komanda kapitanı",

          placeholder: "Komanda kapitanı və ya turnirdə komandanı təmsil edən şəxs komanda ilə bağlı kommunikasiya, oyun vaxtlarının koordinasiyası və təşkilati məsələlər üzrə əsas əlaqələndirici şəxs ola bilər.\n\nKapitanın müəyyən edilməsi komanda üzvlərinin fərdi məsuliyyətini aradan qaldırmır."
        },

        {
          title: "Komanda dəyişiklikləri",

          placeholder: "Turnirin xüsusi qaydalarında icazə verildiyi halda komanda tərkibində dəyişiklik edilə bilər.\n\nQeydiyyat müddəti bitdikdən və ya turnir başladıqdan sonra oyunçu dəyişiklikləri yalnız müvafiq qaydalarda icazə verildiyi hallarda həyata keçirilə bilər."
        }

      ],
    },

    {
      title: "OYUN QAYDALARI",

      subsections: [

        {
          title: "Oyun vaxtı",

          placeholder: "Oyunların keçirilmə tarixi və saatı turnirin təqviminə uyğun müəyyən edilir.\n\nİştirakçılar müəyyən edilmiş oyun vaxtına hazır olmalı və oyunun başlanmasına mane ola biləcək səbəbləri vaxtında bildirməlidirlər."
        },

        {
          title: "Oyunun başlanması",

          placeholder: "Oyun yalnız turnir üçün müəyyən edilmiş qaydalara və texniki tələblərə uyğun şəkildə başladılmalıdır.\n\nTərəflər arasında ayrıca razılaşma yalnız turnirin qaydaları ilə ziddiyyət təşkil etmədiyi halda nəzərə alına bilər."
        },

        {
          title: "Oyunun nəticəsi",

          placeholder: "Oyunun nəticəsi MatchX sistemində, təşkilatçı tərəfindən və ya turnirin xüsusi qaydalarında müəyyən edilmiş digər üsulla qeydə alına bilər.\n\nNəticə ilə bağlı yanlış məlumatın qəsdən təqdim edilməsi və ya nəticənin saxtalaşdırılması qadağandır."
        },

        {
          title: "Texniki problemlər",

          placeholder: "Oyun zamanı internet bağlantısı, cihaz, platforma və ya digər texniki problem yarandıqda iştirakçı mümkün qədər tez komanda kapitanına, təşkilatçıya və ya müəyyən edilmiş MatchX dəstək kanalına məlumat verməlidir.\n\nTexniki problemin nəticəyə təsiri konkret vəziyyət və turnirin xüsusi qaydaları nəzərə alınmaqla qiymətləndirilir."
        },

        {
          title: "İştirak etməmək",

          placeholder: "Komandanın və ya iştirakçının müəyyən edilmiş oyun vaxtında oyuna hazır olmaması texniki məğlubiyyətə və ya digər nəticəyə səbəb ola bilər.\n\nGecikmə və iştirak etməmə ilə bağlı konkret müddətlər və nəticələr turnirin xüsusi qaydalarında müəyyən edilə bilər."
        },

        {
          title: "Nəticələrin dəyişdirilməsi",

          placeholder: "Aşkar texniki səhv, qayda pozuntusu, yanlış nəticə daxil edilməsi və ya digər əsaslı səbəb müəyyən edildikdə nəticə yenidən nəzərdən keçirilə bilər.\n\nNəticənin dəyişdirilməsi yalnız əsaslandırılmış hallarda və turnirin ədalətli keçirilməsini təmin etmək məqsədilə həyata keçirilir."
        }

      ],
    },

    {
      title: "MÜBAHİSƏLƏR",

      subsections: [

        {
          title: "Mübahisənin bildirilməsi",

          placeholder: "İştirakçı oyun nəticəsi, qayda pozuntusu, oyunçu uyğunluğu və ya digər turnir məsələsi ilə bağlı etiraz etmək istəyirsə, müəyyən edilmiş müddət ərzində təşkilatçıya və ya turnir üçün nəzərdə tutulmuş rəsmi kanala müraciət etməlidir."
        },

        {
          title: "Sübutlar",

          placeholder: "Mübahisəyə baxılması zamanı ekran görüntüləri, video qeydləri, oyun məlumatları, MatchX sistemindəki məlumatlar və digər etibarlı sübutlar nəzərə alına bilər.\n\nİştirakçı təqdim etdiyi sübutların saxta və ya dəyişdirilmiş olmamasına görə məsuliyyət daşıyır."
        },

        {
          title: "Qərar",

          placeholder: "Mübahisə üzrə qərar turnirin qaydaları, mövcud sübutlar və oyunun faktiki halları əsasında qəbul edilir.\n\nTəşkilatçı tərəfindən qəbul edilən qərar, MatchX-in texniki və ya platforma səviyyəsində ayrıca səlahiyyəti olmadığı halda, turnirin təşkilati məsələləri üzrə tətbiq edilir."
        },

        {
          title: "Müddətlər",

          placeholder: "Etiraz və şikayətlər turnirin xüsusi qaydalarında müəyyən edilmiş müddət ərzində təqdim edilməlidir.\n\nMüəyyən edilmiş müddət keçdikdən sonra təqdim edilən müraciətlərə yalnız əsaslı səbəb olduqda baxıla bilər."
        }

      ],
    },

    {
      title: "İNTİZAM TƏDBİRLƏRİ",

      subsections: [

        {
          title: "Qayda pozuntusu",

          placeholder: "Bu Qaydaların, turnirin xüsusi qaydalarının və ya MatchX-in tətbiq olunan istifadə qaydalarının pozulması intizam tədbirlərinin tətbiqinə səbəb ola bilər.\n\nTədbirin növü pozuntunun xarakteri, ağırlığı, təkrarlanması və turnirə təsiri nəzərə alınmaqla müəyyən edilə bilər."
        },

        {
          title: "Tədbir növləri",

          placeholder: "Pozuntuya uyğun olaraq aşağıdakı tədbirlərdən biri və ya bir neçəsi tətbiq edilə bilər:\n • Xəbərdarlıq;\n • Oyunun nəticəsinin dəyişdirilməsi və ya ləğvi;\n • Texniki məğlubiyyət;\n • Xal və ya digər turnir göstəricilərinin silinməsi;\n • Müvəqqəti iştirak məhdudiyyəti;\n • Turnirdən uzaqlaşdırılma;\n • MatchX hesabına və ya müəyyən funksiyalara məhdudiyyət tətbiq edilməsi."
        },

        {
          title: "Təkrar pozuntu",

          placeholder: "Eyni və ya oxşar qaydanın təkrar pozulması daha ciddi intizam tədbirinin tətbiqinə səbəb ola bilər.\n\nİştirakçının əvvəlki pozuntuları tədbir müəyyən edilərkən nəzərə alına bilər."
        },

        {
          title: "Digər iştirakçılara təsir",

          placeholder: "İştirakçının hərəkətləri digər komandaların və ya iştirakçıların hüquqlarına, oyunların ədalətli keçirilməsinə və ya turnirin bütövlüyünə ciddi təsir edərsə, daha sərt tədbirlər tətbiq edilə bilər."
        }

      ],
    },

    {
      title: "DİSKVALİFİKASİYA",

      subsections: [

        {
          title: "Diskvalifikasiya əsasları",

          placeholder: "İştirakçı və ya komanda aşağıdakı hallarda turnirdən diskvalifikasiya edilə bilər:\n • Saxtakarlıq və ya nəticələrin manipulyasiyası;\n • Qadağan edilmiş texniki vasitələrdən istifadə;\n • Saxta məlumat və ya saxta hesabdan istifadə;\n • Uyğun olmayan oyunçunun iştirak etdirilməsi;\n • Oyun nəticəsinin əvvəlcədən razılaşdırılması;\n • Ciddi və ya təkrar qayda pozuntusu;\n • Turnirin təhlükəsizliyinə və ya ədalətli keçirilməsinə ciddi müdaxilə."
        },

        {
          title: "Komandanın diskvalifikasiyası",

          placeholder: "Komanda üzvlərindən birinin ciddi pozuntusu pozuntunun xarakterindən və komandanın həmin hərəkətdə iştirakından asılı olaraq bütün komandanın diskvalifikasiyasına səbəb ola bilər.\n\nKomandanın digər üzvlərinin pozuntudan xəbərsiz olması onların fərdi məsuliyyətinin qiymətləndirilməsinə təsir göstərə bilər."
        },

        {
          title: "Diskvalifikasiyanın nəticələri",

          placeholder: "Diskvalifikasiya halında iştirakçı və ya komanda turnirdə iştirak hüququnu itirə, əvvəlki nəticələri ləğv edilə və turnir cədvəlində müvafiq dəyişikliklər edilə bilər.\n\nDiskvalifikasiya digər hüquqi və ya intizam tədbirlərinin tətbiq edilməsinə mane olmur."
        },

        {
          title: "Hesab məhdudiyyəti",

          placeholder: "Ciddi pozuntu MatchX platformasının ümumi qaydalarını da pozduğu halda, diskvalifikasiya ilə yanaşı istifadəçinin MatchX hesabına və ya müəyyən platforma funksiyalarına ayrıca məhdudiyyət tətbiq edilə bilər.\n\nBelə məhdudiyyətlər MatchX-in İstifadəçi Şərtlərinə və digər tətbiq olunan hüquqi sənədlərə uyğun həyata keçirilir."
        }

      ],
    },
    {
      title: "Əlaqə və kommunikasiya",
      placeholder: "MatchX ilə Təşkilatçılar arasında bu Razılaşma, Platformadan istifadə, ödənişlər, texniki məsələlər və digər əlaqəli məsələlərlə bağlı rəsmi kommunikasiya MatchX tərəfindən müəyyən edilmiş rəsmi əlaqə kanalları vasitəsilə həyata keçirilir.\n\nE-poçt: support@matchx.az\n\nŞirkətin tam hüquqi adı: MATCHX MMC\n\nVÖEN: 1203772091\n\nHüquqi ünvan: Bakı şəhəri, Xəzər rayonu, Albalıllqı qısıbısi, 215-ci Buzovna döngəsi, ev 12\n\nRəsmi veb-sayt: matchx.az\n\nMatchX tərəfindən Platformada və ya rəsmi əlaqə kanallarında elan edilmiş digər əlaqə vasitələri də rəsmi kommunikasiya vasitəsi kimi müəyyən edilə bilər.",

    },
    {
      title: "YEKUN MÜDDƏALAR",

      subsections: [

        {
          title: "Qaydaların dəyişdirilməsi",

          placeholder: "MatchX və ya müvafiq hallarda turnirin təşkilatçısı turnirin formatında, texniki xüsusiyyətlərində və ya qaydalarında zəruri dəyişikliklər edə bilər.\n\nƏhəmiyyətli dəyişikliklər mümkün olduğu halda iştirakçılara əvvəlcədən bildirilməlidir."
        },

        {
          title: "Digər sənədlər",

          placeholder: "Bu Qaydalar MatchX-in İstifadəçi Şərtləri, Məxfilik Siyasəti, Cookie Siyasəti, Təşkilatçı Razılaşması və digər tətbiq olunan hüquqi sənədlərlə birlikdə tətbiq edilir.\n\nŞəxsi məlumatların işlənilməsi məsələlərində Məxfilik Siyasəti, cookie və oxşar texnologiyalarla bağlı məsələlərdə Cookie Siyasəti, reklam fəaliyyəti ilə bağlı məsələlərdə isə Reklam Şərtləri tətbiq edilir."
        },

        {
          title: "Qüvvədə qalma",

          placeholder: "Turnirdə iştirakın başa çatması və ya iştirakçının turnirdən uzaqlaşdırılması bu Qaydaların mahiyyətinə görə sonradan da tətbiq edilməli olan müddəalarının qüvvəsinə təsir etmir."
        },

        {
          title: "Qəbul",

          placeholder: "İştirakçı turnirə qeydiyyatdan keçməklə və ya turnirdə iştirak etməklə bu Qaydaları oxuduğunu, başa düşdüyünü və onlara riayət etməyi qəbul etdiyini təsdiq edir."
        }

      ],
    },

  ],

});

export const legalDocumentRegistry = [
  userTermsDocument,
  organizerAgreementDocument,
  advertisingTermsDocument,
  privacyPolicyDocument,
  deleteAccountDocument,
  cookiePolicyDocument,
  tournamentRulesDocument,
  // These remain planned only; no routes are exposed until their content is ready.
  { title: "Ödəniş siyasəti", type: "payment-policy", audience: "user" },
  { title: "Geri ödəniş və ləğvetmə siyasəti", type: "refund-policy", audience: "user" },
];
//\n • 
