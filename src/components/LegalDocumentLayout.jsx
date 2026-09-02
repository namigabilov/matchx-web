import { useEffect } from "react";

export function LegalDocumentSeo({ title, description }) {
  useEffect(() => {
    const previousTitle = document.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.content;
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonicalTag;
    const previousCanonical = canonicalTag?.href;

    document.title = `${title} | MatchX`;

    if (descriptionTag) {
      descriptionTag.content = description;
    }

    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.rel = "canonical";
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = `${window.location.origin}${window.location.pathname}`;

    return () => {
      document.title = previousTitle;
      if (descriptionTag && previousDescription) {
        descriptionTag.content = previousDescription;
      }
      if (createdCanonical) {
        canonicalTag.remove();
      } else if (previousCanonical) {
        canonicalTag.href = previousCanonical;
      }
    };
  }, [description, title]);

  return null;
}

export function LegalDocumentHeader({ document }) {
  return (
    <header className="legal-hero">
      <div className="legal-label">
        <span aria-hidden="true" />
        {document.documentType}
      </div>

      <h1>
        {document.heading?.[0] || document.title}
        {document.heading?.[1] && <><br /><span>{document.heading[1]}</span></>}
      </h1>

      <p>{document.description}</p>

      <div className="legal-meta" aria-label="Sənəd məlumatları">
        <div className="legal-version">
          <span>Versiya</span>
          <strong>{document.version}</strong>
        </div>
        <div>
          <span>Qüvvəyə minmə tarixi</span>
          <strong>{document.effectiveDate}</strong>
        </div>
        <div>
          <span>Son yenilənmə</span>
          <strong>{document.lastUpdated}</strong>
        </div>
      </div>
    </header>
  );
}

export function LegalTableOfContents({ sections }) {
  return (
    <nav className="legal-sidebar" aria-label="Mündəricat">
      <span>Mündəricat</span>
      {sections.map((section, index) => (
        <a href={`#${section.id}`} key={section.id}>
          {String(index + 1).padStart(2, "0")} — {section.title}
        </a>
      ))}
    </nav>
  );
}

export function LegalSection({ number, title, id, className = "", children }) {
  return (
    <section id={id} className={className}>
      <div className="section-number">{number}</div>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function LegalSubsection({ number, children }) {
  return (
    <h3>
      {number && <span className="legal-subsection-number">{number}</span>}
      {children}
    </h3>
  );
}

export function LegalList({ children }) {
  return <ul>{children}</ul>;
}

export function LegalContact({ contact }) {
  return (
    <a className="contact-card" href={`mailto:${contact.email}`}>
      <div>
        <span>E-poçt</span>
        <strong>{contact.email}</strong>
      </div>
      <span className="arrow" aria-hidden="true">↗</span>
    </a>
  );
}

export default function LegalDocumentLayout({ document, children }) {
  return (
    <main className="legal-page">
      <LegalDocumentSeo title={document.title} description={document.description} />
      <div className="legal-container">
        <LegalDocumentHeader document={document} />
        <div className="legal-layout">
          <LegalTableOfContents sections={document.sections} />
          <article className="legal-content">{children}</article>
        </div>
      </div>
    </main>
  );
}
