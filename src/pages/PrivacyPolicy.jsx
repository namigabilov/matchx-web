import { Link } from "react-router-dom";
import LegalDocumentLayout, {
  LegalContact,
  LegalList,
  LegalSection,
  LegalSubsection,
} from "../components/LegalDocumentLayout";
import { privacyPolicyDocument } from "../data/legalDocuments";

export default function PrivacyPolicy() {
  return (
    <LegalDocumentLayout document={privacyPolicyDocument}>
            <LegalSection id="general" number="01" title="Ümumi müddəalar">

              <p>
                MatchX komandaların, oyunçuların və turnir
                təşkilatçılarının futbol fəaliyyətlərini idarə etməsinə
                imkan verən rəqəmsal platformadır.
              </p>

              <p>
                Bu Məxfilik Siyasəti MatchX veb-saytından, mobil
                tətbiqlərindən və digər əlaqəli xidmətlərindən istifadə
                edən şəxslərin məlumatlarının necə toplandığını,
                istifadə edildiyini, saxlanıldığını və qorunduğunu
                izah edir.
              </p>

              <p>
                Platformadan istifadə etməklə bu siyasətdə təsvir olunan
                məlumat emalı qaydaları ilə tanış olduğunuzu təsdiq
                edirsiniz.
              </p>
            </LegalSection>

            <LegalSection id="data" number="02" title="Topladığımız məlumatlar">

              <p>
                MatchX xidmətlərini təqdim etmək və platformanın
                funksiyalarını təmin etmək üçün müxtəlif kateqoriyalı
                məlumatlar toplaya bilər.
              </p>

              <LegalSubsection>Hesab məlumatları</LegalSubsection>

              <LegalList>
                <li>Ad və soyad</li>
                <li>E-poçt ünvanı</li>
                <li>Telefon nömrəsi</li>
                <li>Profil şəkli</li>
                <li>Hesab və giriş məlumatları</li>
                <li>Dil və digər hesab seçimləri</li>
              </LegalList>

              <LegalSubsection>Komanda və oyun məlumatları</LegalSubsection>

              <LegalList>
                <li>Komandanın adı və məlumatları</li>
                <li>Komanda üzvləri</li>
                <li>Oyun və turnir məlumatları</li>
                <li>Oyun nəticələri</li>
                <li>Statistikalar</li>
                <li>Reytinq və Elo göstəriciləri</li>
              </LegalList>

              <LegalSubsection>Platformada yaradılan məlumatlar</LegalSubsection>

              <p>
                Platformanın funksiyalarından istifadə etdiyiniz zaman
                yaratdığınız məzmun və fəaliyyət məlumatları, məsələn
                komanda məlumatları, turnir iştirakları, oyun nəticələri,
                mesajlar və bildirişlərlə əlaqəli məlumatlar sistemdə
                emal oluna bilər.
              </p>
            </LegalSection>

            <LegalSection id="usage" number="03" title="Məlumatlardan necə istifadə edirik">

              <p>
                Topladığımız məlumatlardan əsas məqsəd MatchX
                xidmətlərinin təhlükəsiz, stabil və funksional şəkildə
                təqdim edilməsidir.
              </p>

              <div className="info-grid">
                <div>
                  <strong>01</strong>
                  <h3>Hesabın idarə edilməsi</h3>
                  <p>
                    Qeydiyyat, giriş, hesabın təsdiqlənməsi və profil
                    funksiyalarını təmin etmək.
                  </p>
                </div>

                <div>
                  <strong>02</strong>
                  <h3>Turnir və oyunlar</h3>
                  <p>
                    Komandaların turnirlərə qoşulmasını, oyunların
                    idarə edilməsini və nəticələrin saxlanmasını təmin etmək.
                  </p>
                </div>

                <div>
                  <strong>03</strong>
                  <h3>Statistika və reytinq</h3>
                  <p>
                    Oyun nəticələrindən istifadə edərək statistikaları,
                    turnir cədvəllərini və reytinq göstəricilərini hesablamaq.
                  </p>
                </div>

                <div>
                  <strong>04</strong>
                  <h3>Təhlükəsizlik</h3>
                  <p>
                    Şübhəli fəaliyyətləri aşkar etmək, hesabları qorumaq
                    və platformanın təhlükəsizliyini təmin etmək.
                  </p>
                </div>
              </div>
            </LegalSection>

            <LegalSection id="sharing" number="04" title="Məlumatların paylaşılması">

              <p>
                MatchX şəxsi məlumatlarınızı satmır və şəxsi məlumatlardan
                kommersiya məqsədilə istifadə etmək üçün üçüncü tərəflərə
                təqdim etmir.
              </p>

              <p>
                Bununla belə, xidmətlərin texniki olaraq göstərilməsi üçün
                müəyyən məlumatların xidmət təminatçıları tərəfindən
                emal edilməsi tələb oluna bilər.
              </p>

              <p>
                Məsələn, hostinq, məlumat bazası, e-poçt, təhlükəsizlik,
                analitika və digər texniki xidmətlərin göstərilməsi üçün
                istifadə olunan provayderlər məlumatları yalnız müvafiq
                xidmətin göstərilməsi çərçivəsində emal edə bilər.
              </p>

              <p>
                Qanunla tələb olunan hallarda məlumatlar səlahiyyətli
                dövlət orqanlarına təqdim edilə bilər.
              </p>
            </LegalSection>

            <LegalSection id="storage" number="05" title="Məlumatların saxlanılması">

              <p>
                Şəxsi məlumatlar yalnız onların toplanma məqsədlərini
                yerinə yetirmək üçün zəruri olduğu müddətdə və ya tətbiq
                olunan qanunvericiliyin tələb etdiyi müddət ərzində
                saxlanılır.
              </p>

              <p>
                Hesabınızı sildiyiniz zaman hesaba giriş dərhal dayandırılır.
                Ad, soyad, e-poçt ünvanı, telefon nömrəsi, profil şəkli, giriş
                məlumatları, fərdi statistika və reytinq göstəriciləri daxil
                olmaqla şəxsi məlumatlar aktiv sistemlərdən və ehtiyat
                nüsxələrdən <strong>30 gün ərzində</strong> silinir.
              </p>

              <p>
                Oyun nəticələri, hesablar və turnir cədvəlləri digər
                komandalara və iştirakçılara da aid olduğu üçün silinmir, lakin
                şəxsiyyətinizlə əlaqəsi kəsilərək anonimləşdirilmiş şəkildə
                saxlanılır. Anonimləşdirilmiş qeydlər şəxsi məlumatlarınızı
                ehtiva etmir.
              </p>

              <p>
                Hesabın silinməsi qaydaları, addımlar və silinən məlumatların
                tam siyahısı{" "}
                <Link to="/delete-account">Hesabın silinməsi</Link> səhifəsində
                verilib.
              </p>
            </LegalSection>

            <LegalSection id="security" number="06" title="Təhlükəsizlik">

              <p>
                MatchX istifadəçi məlumatlarını qorumaq üçün müvafiq
                texniki və təşkilati təhlükəsizlik tədbirlərindən istifadə
                edir.
              </p>

              <LegalList>
                <li>Hesab autentifikasiyası və giriş nəzarəti</li>
                <li>Şifrə məlumatlarının təhlükəsiz şəkildə saxlanılması</li>
                <li>Token əsaslı autentifikasiya mexanizmləri</li>
                <li>Şübhəli girişlərin və sessiyaların idarə edilməsi</li>
                <li>Server və məlumat bazası təhlükəsizliyi</li>
              </LegalList>

              <p>
                Bununla belə, internet üzərindən məlumat ötürülməsinin
                tamamilə risksiz olduğuna zəmanət vermək mümkün deyil.
              </p>
            </LegalSection>

            <LegalSection id="cookies" number="07" title="Cookie və texniki məlumatlar">

              <p>
                MatchX platformanın düzgün işləməsi, istifadəçi
                sessiyalarının idarə edilməsi və təhlükəsizlik məqsədləri
                üçün cookie və oxşar texnologiyalardan istifadə edə bilər.
              </p>

              <p>
                Bundan əlavə, platformaya daxil olduğunuz zaman cihaz,
                brauzer, IP ünvanı, əməliyyat sistemi, giriş vaxtı və
                texniki sorğular haqqında məlumatlar server qeydlərində
                saxlanıla bilər.
              </p>

              <p>
                Bu məlumatlar əsasən təhlükəsizlik, problemlərin
                araşdırılması, performansın yaxşılaşdırılması və
                xidmətin stabil işləməsi məqsədi ilə istifadə olunur.
              </p>
            </LegalSection>

            <LegalSection id="rights" number="08" title="İstifadəçi hüquqları">

              <p>
                Tətbiq olunan qanunvericiliyə uyğun olaraq şəxsi
                məlumatlarınızla bağlı müəyyən hüquqlara sahib ola bilərsiniz.
              </p>

              <LegalList>
                <li>Məlumatlarınıza giriş tələb etmək</li>
                <li>Səhv məlumatların düzəldilməsini tələb etmək</li>
                <li>Məlumatların silinməsini tələb etmək</li>
                <li>Məlumatların emalının məhdudlaşdırılmasını tələb etmək</li>
                <li>Məlumatların emalına etiraz etmək</li>
                <li>Hesabınızı bağlamaq və məlumatların silinməsini istəmək</li>
              </LegalList>

              <p>
                Hüquqlarınızdan istifadə etmək üçün aşağıdakı əlaqə
                vasitəsindən bizimlə əlaqə saxlaya bilərsiniz.
              </p>

              <LegalSubsection>Hesabınızı necə silə bilərsiniz</LegalSubsection>

              <p>
                Hesabınızı MatchX mobil tətbiqində{" "}
                <strong>Parametrlər → Hesab → Hesabı sil</strong> addımları ilə
                özünüz silə bilərsiniz. Təsdiq üçün hesabınızın parolu tələb
                olunur.
              </p>

              <p>
                Tətbiqə daxil ola bilmirsinizsə, silinmə sorğusunu{" "}
                <strong>support@matchx.az</strong> ünvanına “Hesabın silinməsi”
                mövzusu ilə göndərə bilərsiniz.
              </p>

              <p>
                Hansı məlumatların silindiyi, hansılarının anonimləşdirilmiş
                şəkildə saxlanıldığı və silinmə müddəti haqqında ətraflı
                məlumat üçün{" "}
                <Link to="/delete-account">Hesabın silinməsi</Link> səhifəsinə
                baxın.
              </p>
            </LegalSection>

            <LegalSection id="children" number="09" title="Yetkinlik yaşına çatmayanlar">

              <p>
                MatchX xidmətləri tətbiq olunan qanunvericiliyin müəyyən
                etdiyi yaş tələblərinə uyğun istifadə edilməlidir.
              </p>

              <p>
                Yetkinlik yaşına çatmayan istifadəçilərin məlumatlarının
                toplanması və istifadəsi ilə bağlı xüsusi qanuni tələblər
                tətbiq oluna bilər. Belə hallarda tələb olunan valideyn və
                ya qanuni nümayəndə razılığı alınmalıdır.
              </p>
            </LegalSection>

            <LegalSection id="changes" number="10" title="Məxfilik siyasətində dəyişikliklər">

              <p>
                MatchX bu Məxfilik Siyasətini zaman-zaman yeniləyə bilər.
                Məsələn, platformaya yeni funksiyalar əlavə edildikdə,
                məlumatların emalı qaydalarında dəyişiklik olduqda və ya
                qanunvericilikdə yeni tələblər yarandıqda siyasət yenilənə
                bilər.
              </p>

              <p>
                Dəyişikliklər bu səhifədə dərc edildiyi tarixdən etibarən
                qüvvəyə minir. Əhəmiyyətli dəyişikliklər olduqda
                istifadəçilərə əlavə bildiriş göndərilə bilər.
              </p>
            </LegalSection>

            <LegalSection id="contact" number="11" title="Əlaqə" className="contact-section">

              <p>
                Məxfilik, şəxsi məlumatlarınız və ya bu siyasətlə bağlı
                hər hansı sualınız varsa, bizimlə əlaqə saxlaya bilərsiniz.
              </p>

              <LegalContact contact={privacyPolicyDocument.contact} />
            </LegalSection>
    </LegalDocumentLayout>
  );
}
