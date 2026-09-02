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
  title: "Advertising Terms",
  type: "advertising-terms",
  path: "/legal/advertising-terms",
  audience: "advertiser",
  audienceLabel: "Advertisers",
  description: "For advertisers using MatchX advertising services.",
  sectionTitles: [
    "Introduction",
    "Advertising Services",
    "Advertiser Responsibilities",
    "Advertising Content",
    "Fees and Payments",
    "Campaigns",
    "Cancellation",
  ],
});

export const cookiePolicyDocument = createPlaceholderDocument({
  title: "Cookie Policy",
  type: "cookie-policy",
  path: "/legal/cookie-policy",
  audience: "visitor",
  audienceLabel: "Website visitors / users",
  description: "Information about cookies and similar technologies.",
  sectionTitles: [
    "What Are Cookies",
    "How MatchX Uses Cookies",
    "Types of Cookies",
    "Managing Cookies",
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
