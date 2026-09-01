import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found-orb" aria-hidden="true" />
      <p className="not-found-code">404</p>
      <p className="eyebrow">SƏHİFƏ TAPILMADI</p>
      <h1 id="not-found-title">
        Bu meydança <span>boşdur.</span>
      </h1>
      <p className="not-found-description">
        Axtardığınız səhifə mövcud deyil, silinib və ya keçid düzgün deyil.
      </p>
      <Link to="/" className="btn btn-primary not-found-link">
        Ana səhifəyə qayıt <span>→</span>
      </Link>
    </section>
  );
}
