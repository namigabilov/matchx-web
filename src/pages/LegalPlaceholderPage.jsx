import LegalDocumentLayout, {
  LegalSection,
  LegalSubsection,
} from "../components/LegalDocumentLayout";

export default function LegalPlaceholderPage({ document }) {
  return (
    <LegalDocumentLayout document={document}>
      {document.sections.map((section, index) => (
        <LegalSection
          id={section.id}
          key={section.id}
          number={String(index + 1).padStart(2, "0")}
          title={section.title}
        >
          <p className="legal-placeholder">{section.placeholder}</p>
          {section.subsections.map((subsection, subsectionIndex) => (
            <div className="legal-subsection" key={subsection.title}>
              <LegalSubsection number={`${index + 1}.${subsectionIndex + 1}`}>
                {subsection.title}
              </LegalSubsection>
              <p className="legal-placeholder">{subsection.placeholder}</p>
            </div>
          ))}
        </LegalSection>
      ))}
    </LegalDocumentLayout>
  );
}
