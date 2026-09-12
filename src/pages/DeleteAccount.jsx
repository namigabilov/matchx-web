import { Link } from "react-router-dom";
import LegalDocumentLayout, {
  LegalContact,
  LegalList,
  LegalSection,
  LegalSubsection,
} from "../components/LegalDocumentLayout";
import { deleteAccountDocument } from "../data/legalDocuments";

export default function DeleteAccount() {
  return (
    <LegalDocumentLayout document={deleteAccountDocument}>
      <LegalSection id="how" number="01" title="Hesabı necə silmək olar">

        <p>
          MatchX hesabınızı istənilən vaxt özünüz, birbaşa MatchX mobil
          tətbiqinin içindən silə bilərsiniz. Bunun üçün heç bir sorğu
          göndərməyinizə ehtiyac yoxdur.
        </p>

        <LegalSubsection>Tətbiq daxilində addımlar</LegalSubsection>

        <div className="info-grid">
          <div>
            <strong>01</strong>
            <h3>Menyunu açın</h3>
            <p>
              MatchX tətbiqinə daxil olun və yan menyudan
              <strong> Parametrlər</strong> bölməsini seçin.
            </p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Hesab bölməsi</h3>
            <p>
              Parametrlər səhifəsində <strong>Hesab</strong> bəndinə keçin.
            </p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Hesabı sil</h3>
            <p>
              Səhifənin aşağısındakı <strong>Hesabı sil</strong> düyməsinə
              toxunun və açılan təsdiq pəncərəsini qəbul edin.
            </p>
          </div>

          <div>
            <strong>04</strong>
            <h3>Parolu təsdiqləyin</h3>
            <p>
              Təhlükəsizlik üçün hesabınızın <strong>parolunu</strong> daxil
              edin. Parol təsdiqləndikdən sonra hesab silinmə prosesi
              başlayır.
            </p>
          </div>
        </div>

        <p>
          Hesab silindikdən sonra həmin hesabla MatchX-ə daxil olmaq mümkün
          olmayacaq və əməliyyat geri qaytarıla bilməz.
        </p>
      </LegalSection>

      <LegalSection id="email" number="02" title="E-poçt vasitəsilə sorğu">

        <p>
          Tətbiqə daxil ola bilmirsinizsə və ya hesabı tətbiq daxilindən silmək
          mümkün deyilsə, silinmə sorğusunu e-poçt vasitəsilə göndərə
          bilərsiniz.
        </p>

        <LegalList>
          <li>
            Sorğunu <strong>support@matchx.az</strong> ünvanına göndərin
          </li>
          <li>
            Mövzu sətrinə <strong>“Hesabın silinməsi”</strong> yazın
          </li>
          <li>
            Məktubun mətnində hesabınıza aid <strong>e-poçt ünvanını</strong>{" "}
            və ya <strong>istifadəçi adını</strong> qeyd edin
          </li>
          <li>
            Sorğunu hesabınızda qeydiyyatdan keçmiş e-poçt ünvanından göndərin
          </li>
        </LegalList>

        <p>
          Sorğu daxil olduqdan sonra hesabın sahibi olduğunuzu təsdiqləmək üçün
          sizinlə əlaqə saxlanıla bilər. Təsdiqdən sonra hesab silinir və bu
          barədə e-poçtla məlumatlandırılırsınız.
        </p>

        <LegalContact contact={deleteAccountDocument.contact} />
      </LegalSection>

      <LegalSection id="deleted" number="03" title="Silinən məlumatlar">

        <p>
          Hesab silindikdə aşağıdakı kateqoriyalara aid şəxsi məlumatlar
          sistemdən silinir:
        </p>

        <LegalSubsection>Hesab məlumatları</LegalSubsection>

        <LegalList>
          <li>Ad və soyad</li>
          <li>E-poçt ünvanı</li>
          <li>Telefon nömrəsi</li>
          <li>Profil şəkli</li>
          <li>Hesab və giriş məlumatları, o cümlədən parol</li>
          <li>Dil və digər hesab seçimləri</li>
        </LegalList>

        <LegalSubsection>Profil və fəaliyyət məlumatları</LegalSubsection>

        <LegalList>
          <li>İstifadəçi profili və oyunçu məlumatları</li>
          <li>Komanda üzvlüyü qeydləri</li>
          <li>Fərdi statistika, reytinq və Elo göstəriciləri</li>
          <li>Bildiriş parametrləri və cihaz bildiriş tokenləri</li>
          <li>Sessiya və autentifikasiya tokenləri</li>
        </LegalList>
      </LegalSection>

      <LegalSection id="kept" number="04" title="Saxlanılan məlumatlar">

        <p>
          Turnirlərin və oyunların nəticələri digər komandalara və
          iştirakçılara da aid olduğu üçün bu qeydlər tam silinmir, lakin
          şəxsiyyətinizlə əlaqəsi kəsilir.
        </p>

        <LegalList>
          <li>
            Oyun nəticələri, hesablar və turnir cədvəlləri —{" "}
            <strong>anonimləşdirilmiş şəkildə</strong> saxlanılır
          </li>
          <li>
            Turnir tarixçəsi və komanda nəticələri — fərdi şəxsi məlumatlar
            çıxarılmaqla saxlanılır
          </li>
        </LegalList>

        <p>
          Anonimləşdirilmiş qeydlər sizin adınızı, e-poçt ünvanınızı, telefon
          nömrənizi, profil şəklinizi və ya hesabınıza aid digər şəxsi
          məlumatları ehtiva etmir və həmin qeydlər əsasında şəxsiyyətinizin
          müəyyən edilməsi mümkün deyil.
        </p>

        <p>
          Bundan başqa heç bir şəxsi məlumat saxlanılmır.
        </p>
      </LegalSection>

      <LegalSection id="timeline" number="05" title="Silinmə müddəti">

        <p>
          Hesab silindikdə və ya silinmə sorğusu təsdiqləndikdə hesaba giriş
          dərhal dayandırılır.
        </p>

        <p>
          Şəxsi məlumatlar aktiv sistemlərdən və ehtiyat nüsxələrdən{" "}
          <strong>30 gün ərzində</strong> tam silinir və ya geri qaytarıla
          bilməyəcək şəkildə anonimləşdirilir.
        </p>

        <p>
          Bu müddət ehtiyat nüsxələrin dövriyyəsi və texniki təmizləmə
          proseslərinin tamamlanması üçün nəzərdə tutulub. 30 gün keçdikdən
          sonra hesabınıza aid şəxsi məlumatlar MatchX sistemlərində qalmır.
        </p>
      </LegalSection>

      <LegalSection id="contact" number="06" title="Əlaqə" className="contact-section">

        <p>
          Hesabın silinməsi və ya şəxsi məlumatlarınızla bağlı sualınız varsa,
          bizimlə əlaqə saxlaya bilərsiniz. Məlumatların emalı qaydaları
          haqqında ətraflı məlumatı{" "}
          <Link to="/privacy-policy">Məxfilik Siyasəti</Link> səhifəsində tapa
          bilərsiniz.
        </p>

        <LegalContact contact={deleteAccountDocument.contact} />
      </LegalSection>
    </LegalDocumentLayout>
  );
}
