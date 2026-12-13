import type { ToolDefinition } from "@/registry/tools";

export interface ToolGuideStep {
  title: string;
  body: string;
}

export interface ToolGuide {
  /** Page-section heading. Falls back to the tool name when omitted. */
  heading: string;
  /** Short paragraphs shown before the steps. */
  summary: string[];
  steps: ToolGuideStep[];
  useCases: string[];
  faq: { question: string; answer: string }[];
  related: { slug: string; reason: string }[];
}

/**
 * Long-form, tool-specific content rendered under the tool UI. This gives
 * search engines something useful to index beyond the interactive control and
 * links related tools together. Keep the copy accurate to the implementation.
 */
export const toolGuides: Partial<Record<ToolDefinition["id"], ToolGuide>> = {
  "edit-metadata": {
    heading: "How to edit PDF metadata",
    summary: [
      "Every PDF carries a small set of document properties: a title, an author, a subject, keywords, the program that created it, and timestamps. Readers, print dialogs, learning-management systems and search tools often show these values, even though they are not printed on the page.",
      "This tool edits the standard document information in the browser. It is useful when a file inherits a title such as “Untitled” or still names a previous employer, a colleague, or an internal project. The page content, layout and signatures are left exactly as they were.",
    ],
    steps: [
      {
        title: "Choose the PDF",
        body: "Drop the file into the box or use the file picker. The PDF is read in this tab and is never uploaded.",
      },
      {
        title: "Edit the fields",
        body: "Change the Title and Author in Easy mode. Switch to Advanced to add a Subject and comma-separated Keywords. Leave a field empty to clear it.",
      },
      {
        title: "Save the metadata",
        body: "Select Save Metadata to create a new copy with the updated properties. The original file on your device is not changed.",
      },
      {
        title: "Check the result",
        body: "Open the downloaded PDF in a reader’s document properties panel, or run it through Inspect Metadata, to confirm the values.",
      },
    ],
    useCases: [
      "A report or thesis shows “Untitled” in the reader tab, print dialog or citation manager.",
      "The author field still names a previous employer, a colleague who supplied the template, or an internal team.",
      "You need a consistent title, author and subject across a set of handouts, contracts or archival files.",
      "Old keywords or a stale subject line reveal an internal project name that should not travel with the file.",
      "A document is stored in a digital archive, LMS or records system that indexes PDF properties.",
    ],
    faq: [
      {
        question: "Does editing metadata change what the PDF looks like?",
        answer:
          "No. The title, author, subject and keywords are document properties. The pages, text, images, annotations and signatures are not redrawn or changed.",
      },
      {
        question: "Which fields can I edit?",
        answer:
          "Title and Author are in Easy mode. Subject and Keywords are in Advanced mode. The producer and creator programs and the creation and modification dates are not editable in this tool.",
      },
      {
        question: "Is the PDF uploaded to a server?",
        answer:
          "No. The file is read and rewritten in this browser tab. Nothing is uploaded, stored or sent to SuperPDF.",
      },
      {
        question: "Can I clear a field instead of changing it?",
        answer:
          "Yes. Leave the field blank and save. An empty value clears that property in the output file.",
      },
      {
        question: "How do I check what is still stored in the file?",
        answer:
          "Use Inspect Metadata to read the title, author, subject, keywords, creator, producer, dates, page count and encryption state. If you want to remove the standard document properties instead, use Remove Metadata.",
      },
    ],
    related: [
      {
        slug: "inspect-metadata",
        reason: "Read the properties before and after you edit them.",
      },
      {
        slug: "remove-metadata",
        reason: "Clear the title, author and other document properties entirely.",
      },
      {
        slug: "redact",
        reason: "Black out visible private details on the page itself.",
      },
      {
        slug: "protect",
        reason: "Add a password before the file leaves your device.",
      },
    ],
  },
  "remove-metadata": {
    heading: "How to remove PDF metadata",
    summary: [
      "PDF properties can reveal more than the visible page: who created the file, which program produced it, the original title, an internal subject line, and keywords. That is useful provenance in an archive, but it is often unnecessary in a file that leaves an organisation.",
      "This tool clears the standard document information fields in the browser. It does not upload the file, and it does not change the visible pages.",
    ],
    steps: [
      {
        title: "Choose the PDF",
        body: "Drop the file into the box or open it with the file picker. The file stays in this tab.",
      },
      {
        title: "Remove the properties",
        body: "Run the tool once. It clears the standard title, author, subject, keywords, creator and producer fields.",
      },
      {
        title: "Inspect the result",
        body: "Open the downloaded copy with Inspect Metadata before sharing it, especially if the original came from an unfamiliar source.",
      },
    ],
    useCases: [
      "A draft still carries the author’s name or a previous employer in its properties.",
      "You are publishing a template and do not want your organisation’s internal details in the metadata.",
      "A document is being sent to a client, journalist or public records portal.",
      "You want a cleaner starting point before adding new title and author values.",
    ],
    faq: [
      {
        question: "What does this tool remove?",
        answer:
          "It clears the standard PDF document information fields: title, author, subject, keywords, creator and producer.",
      },
      {
        question: "Does it remove every hidden byte in the file?",
        answer:
          "No. It clears the standard document information. Embedded XMP packets, attachments, annotations, form values and the visible page content are separate. Inspect a sensitive file carefully before sharing it, and redact visible details with the Redact tool.",
      },
      {
        question: "Is the PDF uploaded?",
        answer:
          "No. The file is processed in this tab. No copy is sent to a server.",
      },
      {
        question: "Can I set new metadata instead?",
        answer:
          "Yes. Use Edit PDF Metadata after removing the old values. That tool writes a new title, author, subject and keywords.",
      },
    ],
    related: [
      {
        slug: "edit-metadata",
        reason: "Replace the cleared fields with new, intentional values.",
      },
      {
        slug: "inspect-metadata",
        reason: "See what the file still contains before you share it.",
      },
      {
        slug: "redact",
        reason: "Remove visible private text, not just document properties.",
      },
      {
        slug: "flatten-pdf",
        reason: "Make annotations and form values part of the page.",
      },
    ],
  },
  "inspect-metadata": {
    heading: "How to inspect PDF metadata",
    summary: [
      "Before you share a PDF, it helps to know what it says about itself. This tool reads the document properties and basic page information in the browser: title, author, subject, keywords, creator, producer, creation and modification dates, page count, page sizes and whether the file is encrypted.",
      "It is a read-only check. The file is not uploaded, changed or saved by the tool.",
    ],
    steps: [
      {
        title: "Choose the PDF",
        body: "Drop the file into the box or use the file picker. The properties are read in this tab.",
      },
      {
        title: "Read the properties",
        body: "The panel lists the document information, the page count and the size of each page in points.",
      },
      {
        title: "Decide what to change",
        body: "Edit the values with Edit PDF Metadata, clear them with Remove Metadata, or redact visible details on the page.",
      },
    ],
    useCases: [
      "Checking a contract, CV or submission for an unexpected author or organisation name.",
      "Auditing a batch of files before publishing them on a website or records portal.",
      "Confirming that a metadata edit or removal worked.",
      "Reading a PDF’s page sizes before printing or resizing it.",
    ],
    faq: [
      {
        question: "What metadata can I see?",
        answer:
          "Title, author, subject, keywords, creator, producer, creation and modification dates, page count, page sizes and whether the PDF reports itself as encrypted.",
      },
      {
        question: "Does inspecting the file upload it?",
        answer:
          "No. The PDF is opened and read in this tab. Nothing is uploaded or stored.",
      },
      {
        question: "Why are some fields marked “Not available”?",
        answer:
          "A PDF may omit a property, or an encrypted or unusually structured file may not expose it. The inspector shows what the local PDF engine can read.",
      },
      {
        question: "How do I remove what I find?",
        answer:
          "Use Remove Metadata for the standard document properties, Edit PDF Metadata to replace them, or Redact for visible text and images on the page.",
      },
    ],
    related: [
      {
        slug: "edit-metadata",
        reason: "Change the title, author, subject and keywords.",
      },
      {
        slug: "remove-metadata",
        reason: "Clear the standard document properties.",
      },
      {
        slug: "redact",
        reason: "Remove visible private details from the page.",
      },
      {
        slug: "page-size",
        reason: "Resize pages after checking their dimensions.",
      },
    ],
  },
};
