export default function Home() {
  return (
    <main className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="badge">
            <span className="badge-dot" />
            Futbolun rəqəmsal platforması
          </div>

          <h1>
            Komandanı qur.
            <br />
            <span>Turnirini qazan.</span>
          </h1>

          <p className="hero-description">
            MatchX komandaları, oyunları və turnirləri bir platformada
            birləşdirir. Oyunlarını idarə et, nəticələrini izlə və
            reytinqində yüksəl.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="https://app.matchx.az">
              MatchX-ə qoşul
              <span>→</span>
            </a>

            <a className="btn btn-secondary" href="https://app.matchx.az">
              Turnirlərə bax
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>100+</strong>
              <span>Komanda</span>
            </div>

            <div>
              <strong>500+</strong>
              <span>Oyun</span>
            </div>

            <div>
              <strong>5+</strong>
              <span>Turnir</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="football-glow" />

          <div className="score-card">
            <div className="score-header">
              <span>PREMIER LEAGUE</span>
              <span className="live">● LIVE</span>
            </div>

            <div className="teams">
              <div className="team">
                <div className="team-logo">M</div>
                <span>Faventia FC</span>
              </div>

              <div className="score">
                <strong>3</strong>
                <span>-</span>
                <strong>2</strong>
              </div>

              <div className="team">
                <div className="team-logo opponent">X</div>
                <span>Victory United</span>
              </div>
            </div>

            <div className="match-info">
              <span>Final</span>
              <span>90+3'</span>
            </div>
          </div>

          <div className="ranking-card">
            <div className="ranking-title">
              <span>🏆</span>
              <strong>Reytinq</strong>
            </div>

            <div className="ranking-row active">
              <span>01</span>
              <strong>Match FC</strong>
              <b>1542</b>
            </div>

            <div className="ranking-row">
              <span>02</span>
              <strong>United</strong>
              <b>1487</b>
            </div>

            <div className="ranking-row">
              <span>03</span>
              <strong>Legends</strong>
              <b>1431</b>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="section-heading">
          <span className="eyebrow">MATCHX PLATFORM</span>
          <h2>
            Futbol üçün lazım olan
            <br />
            <span>hər şey bir yerdə.</span>
          </h2>
        </div>

        <div className="feature-grid">
          <article className="feature-card large">
            <div className="feature-icon">⚽</div>
            <h3>Komandanı idarə et</h3>
            <p>
              Komanda üzvlərini əlavə et, heyəti idarə et və komandanın
              bütün oyun tarixçəsini bir yerdən izləyin.
            </p>
            <div className="feature-number">01</div>
          </article>

          <article className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Turnirlər</h3>
            <p>
              Açıq turnirləri kəşf et və komandanla yarışa qoşul.
            </p>
            <div className="feature-number">02</div>
          </article>

          <article className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Statistika</h3>
            <p>
              Oyun nəticələri, komanda statistikaları və reytinq
              avtomatik hesablanır.
            </p>
            <div className="feature-number">03</div>
          </article>

          <article className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-time nəticələr</h3>
            <p>
              Qarşılaşmaların nəticələrini və dəyişiklikləri anında
              izləyin.
            </p>
            <div className="feature-number">04</div>
          </article>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works">
        <div className="section-heading center">
          <span className="eyebrow">3 ADDIMDA</span>
          <h2>
            Oyuna başlamaq
            <br />
            <span>çox asandır.</span>
          </h2>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Hesabını yarat</h3>
            <p>
              Bir neçə saniyəyə MatchX hesabını yarat və profilini hazırla.
            </p>
          </div>

          <div className="step-line" />

          <div className="step">
            <div className="step-number">02</div>
            <h3>Komandanı qur</h3>
            <p>
              Komanda yarat, oyunçularını əlavə et və öz heyətini formalaşdır.
            </p>
          </div>

          <div className="step-line" />

          <div className="step">
            <div className="step-number">03</div>
            <h3>Oyuna başla</h3>
            <p>
              Turnirə qoşul, oyunlarını keçir və reytinqdə yüksəl.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta-glow" />

        <span className="eyebrow">SƏNİN NÖVBƏNDİR</span>

        <h2>
          Komandanı meydançaya
          <br />
          <span>çıxarmağa hazırsan?</span>
        </h2>

        <p>
          MatchX-də öz komandanı yarat və futbol macərana bu gün başla.
        </p>

        <a className="btn btn-primary" href="https://app.matchx.az">
          İndi başla
          <span>→</span>
        </a>
      </section>
    </main>
  );
}
