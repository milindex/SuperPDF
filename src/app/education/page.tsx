import Link from "next/link";
import Icon from "@/components/Icon/Icon";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import StaticPage from "@/components/StaticPage/StaticPage";
import { educationBenefits, educationUseCases } from "@/data/page-content";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import styles from "./page.module.scss";

export const metadata = pageMetadata({
  title: "PDF tools for students, teachers and schools",
  description:
    "Free, private PDF tools for education. Merge readings, convert handouts, OCR scanned papers and fill forms in the browser — student files never leave the device.",
  path: "/education",
});

const educationFaqs = [
  {
    question: "Are the PDF tools really free for schools?",
    answer:
      "Yes. Every tool is free to use, with no account, no per-seat licence and no daily limit. There is no paid education tier to unlock.",
  },
  {
    question: "Do student files get uploaded to a server?",
    answer:
      "No. A file is opened and processed in the browser tab. It is not uploaded, stored or sent to SuperPDF, so there is no student file store for an administrator to review.",
  },
  {
    question: "Can students use SuperPDF on a Chromebook or tablet?",
    answer:
      "Yes. The tools run in a current Chrome, Edge, Firefox or Safari browser, including Chromebooks and tablets. Very large files are easier on a computer because they need more memory.",
  },
  {
    question: "Does it work offline for exams or field work?",
    answer:
      "Yes, after the first load. Add SuperPDF to the home screen and the installed tools keep working without a connection. OCR downloads a language model the first time it is used.",
  },
  {
    question: "Which tools are most useful for teachers?",
    answer:
      "Merge PDF for reading packs, Split PDF and Extract Pages for single readings, Add Page Numbers for course packs, Word to PDF and PDF to Word for handouts, and OCR PDF for scanned papers.",
  },
  {
    question: "Is there anything to install or manage?",
    answer:
      "No. Teachers and students open a tool and use it. There is no account to create, no extension to install and no software to update on a school device.",
  },
];

export default function EducationPage() {
  return (
    <StaticPage
      centered
      path="/education"
      title="SuperPDF for education"
      intro="A full PDF toolkit for students, teachers and researchers that runs in the browser. Convert handouts, build reading packs, OCR scanned papers and fill in forms without uploading a student file."
    >
      <JsonLd data={faqJsonLd(educationFaqs)} />

      <section className={styles.section} aria-labelledby="classroom-tasks">
        <h2 id="classroom-tasks" className={styles.sectionTitle}>
          Common classroom tasks
        </h2>
        <p className={styles.sectionLede}>
          Each job links to the tool that does it. The file stays on the device
          for every one of them.
        </p>
        <div className={styles.useCases}>
          {educationUseCases.map((useCase) => (
            <Link
              key={useCase.slug}
              href={`/tools/${useCase.slug}`}
              className={styles.case}
            >
              <span className={styles.caseIcon} aria-hidden="true">
                <Icon name={useCase.icon} size={24} />
              </span>
              <span className={styles.caseTitle}>{useCase.title}</span>
              <span className={styles.caseDesc}>{useCase.description}</span>
              <span className={styles.caseAction}>
                Open tool <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="education-how">
        <h2 id="education-how" className={styles.sectionTitle}>
          How it works
        </h2>
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">
              01
            </span>
            <div>
              <h3 className={styles.stepTitle}>Open a tool and choose a file</h3>
              <p className={styles.stepBody}>
                Pick a tool from the{" "}
                <Link href="/tools" className={styles.inlineLink}>
                  full list
                </Link>
                , then drop in a PDF, Word document, spreadsheet, image or scan.
              </p>
            </div>
          </li>
          <li className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">
              02
            </span>
            <div>
              <h3 className={styles.stepTitle}>Work on it in the browser</h3>
              <p className={styles.stepBody}>
                The page reads and changes the file on the student’s device.
                There is no upload step and no server round trip, so there is
                nothing to wait for and no copy to clean up.
              </p>
            </div>
          </li>
          <li className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">
              03
            </span>
            <div>
              <h3 className={styles.stepTitle}>Download the result</h3>
              <p className={styles.stepBody}>
                Save the finished PDF or converted file, then share it through
                the school’s usual channel. Closing the tab releases the working
                copy.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="for-teachers">
        <h2 id="for-teachers" className={styles.sectionTitle}>
          For teachers
        </h2>
        <p className={styles.sectionLede}>
          Assemble course packs and adapt handouts without a desktop suite or a
          document platform account.
        </p>
        <ul className={styles.linkList}>
          <li>
            <Link href="/tools/merge-pdf" className={styles.inlineLink}>
              Merge PDF
            </Link>{" "}
            to combine a reading list, handouts and lab sheets into one file.
          </li>
          <li>
            <Link href="/tools/split-pdf" className={styles.inlineLink}>
              Split PDF
            </Link>{" "}
            or{" "}
            <Link href="/tools/extract-pdf-pages" className={styles.inlineLink}>
              Extract Pages
            </Link>{" "}
            to send one reading without the rest of the pack.
          </li>
          <li>
            <Link href="/tools/page-numbers" className={styles.inlineLink}>
              Add Page Numbers
            </Link>{" "}
            so printed handouts stay in order.
          </li>
          <li>
            <Link href="/tools/word-to-pdf" className={styles.inlineLink}>
              Word to PDF
            </Link>{" "}
            and{" "}
            <Link href="/tools/pdf-to-word" className={styles.inlineLink}>
              PDF to Word
            </Link>{" "}
            to move a handout between editable and fixed formats.
          </li>
          <li>
            <Link href="/tools/ocr-pdf" className={styles.inlineLink}>
              PDF OCR
            </Link>{" "}
            to make old scanned papers searchable and selectable.
          </li>
          <li>
            <Link href="/tools/watermark" className={styles.inlineLink}>
              Watermark PDF
            </Link>{" "}
            to mark drafts, or{" "}
            <Link href="/tools/protect" className={styles.inlineLink}>
              Protect PDF
            </Link>{" "}
            before a confidential file is shared.
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="for-students">
        <h2 id="for-students" className={styles.sectionTitle}>
          For students
        </h2>
        <p className={styles.sectionLede}>
          Handle submissions and reading on the device you already have,
          including a phone or Chromebook.
        </p>
        <ul className={styles.linkList}>
          <li>
            <Link href="/tools/compress" className={styles.inlineLink}>
              Compress PDF
            </Link>{" "}
            when an assignment portal has a file-size limit.
          </li>
          <li>
            <Link href="/tools/pdf-to-word" className={styles.inlineLink}>
              PDF to Word
            </Link>{" "}
            or{" "}
            <Link href="/tools/pdf-to-markdown" className={styles.inlineLink}>
              PDF to Markdown
            </Link>{" "}
            to quote and annotate a paper in your notes.
          </li>
          <li>
            <Link href="/tools/fill-forms" className={styles.inlineLink}>
              Fill Out PDF
            </Link>{" "}
            for an application or course form, without printing it first.
          </li>
          <li>
            <Link href="/tools/sign-pdf" className={styles.inlineLink}>
              Sign PDF
            </Link>{" "}
            to add a signature to a permission slip or declaration.
          </li>
          <li>
            <Link href="/tools/scan-to-pdf" className={styles.inlineLink}>
              Scan to PDF
            </Link>{" "}
            to turn a worksheet or handwritten page into a clean PDF with the
            phone camera.
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="for-researchers">
        <h2 id="for-researchers" className={styles.sectionTitle}>
          For researchers and libraries
        </h2>
        <p className={styles.sectionLede}>
          Work with scanned archives and share files without leaking author or
          institution details in the document properties.
        </p>
        <ul className={styles.linkList}>
          <li>
            <Link href="/tools/ocr-pdf" className={styles.inlineLink}>
              PDF OCR
            </Link>{" "}
            to add a searchable text layer to a scanned article or thesis.
          </li>
          <li>
            <Link href="/tools/pdf-to-text" className={styles.inlineLink}>
              PDF to Text
            </Link>{" "}
            and{" "}
            <Link href="/tools/pdf-to-markdown" className={styles.inlineLink}>
              PDF to Markdown
            </Link>{" "}
            for reading lists, notes and text analysis.
          </li>
          <li>
            <Link href="/tools/extract-pdf-images" className={styles.inlineLink}>
              Extract Images
            </Link>{" "}
            or{" "}
            <Link href="/tools/export-thumbnails" className={styles.inlineLink}>
              Export Thumbnails
            </Link>{" "}
            for figures, slides and catalogue previews.
          </li>
          <li>
            <Link href="/tools/inspect-metadata" className={styles.inlineLink}>
              Inspect Metadata
            </Link>{" "}
            to see who and what a file names, then{" "}
            <Link href="/tools/remove-metadata" className={styles.inlineLink}>
              Remove Metadata
            </Link>{" "}
            or{" "}
            <Link href="/tools/edit-metadata" className={styles.inlineLink}>
              Edit PDF Metadata
            </Link>{" "}
            before publishing it.
          </li>
          <li>
            <Link href="/tools/merge-pdf" className={styles.inlineLink}>
              Merge PDF
            </Link>{" "}
            to assemble appendices, transcripts and evidence packs.
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="education-privacy">
        <h2 id="education-privacy" className={styles.sectionTitle}>
          Privacy and data protection
        </h2>
        <p className={styles.bodyText}>
          Student work can include names, dates of birth, medical notes,
          assessments and family details. Sending that file to an online
          converter creates a copy on someone else’s server. SuperPDF avoids
          that step: the file is read and changed by engines running in the
          browser, and the result is written back to the device.
        </p>
        <p className={styles.bodyText}>
          There is no student file store to review, no account directory to
          manage and no upload history to configure. The site uses anonymous,
          cookieless page analytics, not document analytics. Read the{" "}
          <Link href="/privacy" className={styles.inlineLink}>
            privacy policy
          </Link>{" "}
          for the full description.
        </p>
        <ul className={styles.benefitList}>
          {educationBenefits.map((benefit) => (
            <li key={benefit} className={styles.benefit}>
              <span className={styles.benefitCheck} aria-hidden="true">
                ✓
              </span>
              {benefit}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="education-devices">
        <h2 id="education-devices" className={styles.sectionTitle}>
          Works on the devices schools already have
        </h2>
        <p className={styles.bodyText}>
          SuperPDF runs in a current browser, so it works on Windows laptops,
          Macs, Chromebooks, iPads and Android tablets. There is nothing to
          install and no administrator deployment. After the first visit, the
          installed tools can keep working offline, which helps on a weak school
          network or during fieldwork.
        </p>
        <p className={styles.bodyText}>
          Very large files still need memory and time to process. For a long
          thesis or a high-resolution scan, a computer is more comfortable than
          a phone. If a file is too large, try{" "}
          <Link href="/tools/compress" className={styles.inlineLink}>
            Compress PDF
          </Link>{" "}
          or split it into chapters first.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="education-faq">
        <h2 id="education-faq" className={styles.sectionTitle}>
          Questions from schools
        </h2>
        <div className={styles.faq}>
          {educationFaqs.map((faq) => (
            <details key={faq.question} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>{faq.question}</summary>
              <p className={styles.faqAnswer}>{faq.answer}</p>
            </details>
          ))}
        </div>
        <p className={styles.cta}>
          Using SuperPDF in a course or institution?{" "}
          <Link href="/contact" className={styles.inlineLink}>
            Tell us what would help
          </Link>
          .
        </p>
      </section>
    </StaticPage>
  );
}
