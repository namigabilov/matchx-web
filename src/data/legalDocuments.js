export const privacyPolicyDocument = {
  title: "Privacy Policy",
  heading: ["Məxfilik", "siyasəti"],
  type: "privacy-policy",
  documentType: "Privacy Policy",
  audience: "user",
  acceptance: { required: false },
  version: "1.0",
  effectiveDate: "1 sentyabr 2026",
  lastUpdated: "1 sentyabr 2026",
  description:
    "MatchX istifadəçilərinin şəxsi məlumatlarının qorunmasına və şəffaf şəkildə idarə edilməsinə önəm verir. Bu siyasət platformadan istifadə etdiyiniz zaman hansı məlumatların toplandığını, necə istifadə edildiyini və hansı hüquqlara sahib olduğunuzu izah edir.",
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
  hubDescription: "How MatchX handles personal data.",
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
  title: "User Terms",
  type: "user-terms",
  path: "/legal/terms",
  audience: "user",
  audienceLabel: "Normal MatchX users",
  description: "For normal MatchX users.",
  sectionTitles: [
    {
      title: "Introduction",
      subsections: [
        { title: "Purpose", placeholder: "[EXAMPLE PLACEHOLDER CONTENT]" },
        { title: "Scope", placeholder: "[EXAMPLE PLACEHOLDER CONTENT]" },
      ],
    },
    {
      title: "Account and Registration",
      placeholder: "hello",
    },
    "Use of MatchX",
    "User Responsibilities",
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
  title: "REKLAM ŞƏRTLƏRİ",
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
  title: "MATCHX COOKIE SİYASƏTİ",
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
  title: "Tournament Rules",
  type: "tournament-rules",
  path: "/legal/tournament-rules",
  audience: "participant",
  audienceLabel: "Tournament participants",
  description: "Rules applicable to tournament participation.",
  sectionTitles: [
    "General Rules",
    "Tournament Participation",
    "Team Rules",
    "Match Rules",
    "Disputes",
    "Penalties",
    "Disqualification",
  ],
});

export const legalDocumentRegistry = [
  userTermsDocument,
  organizerAgreementDocument,
  advertisingTermsDocument,
  privacyPolicyDocument,
  cookiePolicyDocument,
  tournamentRulesDocument,
  // These remain planned only; no routes are exposed until their content is ready.
  { title: "Payment Policy", type: "payment-policy", audience: "user" },
  { title: "Refund & Cancellation Policy", type: "refund-policy", audience: "user" },
];
//\n • 