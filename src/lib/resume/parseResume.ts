import "server-only";
import { Buffer } from "node:buffer";

export interface ParsedResume {
  name?: string;
  email?: string;
  phone?: string;
  skills?: string[];
  education?: string[];
  experience?: string[];
  rawText: string;
}

// ---------- Helpers ----------
function extractEmail(text: string): string | undefined {
  const match = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return match ? match[0] : undefined;
}

function extractPhone(text: string): string | undefined {
  // More flexible phone number patterns
  const patterns = [
    // International format: +1 (555) 123-4567
    /(?:\+\d{1,3}[\s-]?)?(?:\(\d{2,4}\)[\s-]?)?\d{3,4}[\s-]?\d{3,4}[\s-]?\d{0,4}/,
    // US format: (555) 123-4567
    /\(\d{3}\)\s?\d{3}[\s-]?\d{4}/,
    // Simple format: 555-123-4567 or 555.123.4567
    /\d{3}[\s\-\.]\d{3}[\s\-\.]\d{4}/,
    // 10 digit format: 5551234567
    /\b\d{10}\b/,
    // 11 digit format: 15551234567
    /\b1\d{10}\b/
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return match[0];
    }
  }

  return undefined;
}

function extractName(text: string): string | undefined {
  const lines = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);

  // Look for name patterns in the first few lines
  for (let i = 0; i < Math.min(10, lines.length); i++) {
    const line = lines[i];

    // Skip common resume headers
    if (/resume|curriculum vitae|cv|profile|contact|objective|summary/i.test(line)) continue;

    // Skip lines that look like addresses, phone numbers, or emails
    if (/@|phone|tel|address|street|city|state|zip|linkedin|github/i.test(line)) continue;

    // Skip lines that are too short or too long
    if (line.length < 2 || line.length > 80) continue;

    // Look for lines that could be names (1-5 words, reasonable length)
    const words = line.split(/\s+/);
    if (words.length >= 1 && words.length <= 5) {
      // Check if it looks like a name (contains letters, not just numbers/symbols)
      if (/^[a-zA-Z\s\.\-']+$/.test(line)) {
        // Additional check: should have at least one word with 2+ characters
        const hasValidWord = words.some(word => word.length >= 2);
        if (hasValidWord) {
          return line;
        }
      }
    }
  }

  // Fallback: look for any line that might be a name in the first 5 lines
  for (let i = 0; i < Math.min(5, lines.length); i++) {
    const line = lines[i];
    if (line.length > 2 && line.length < 50 && /^[a-zA-Z\s\.\-']+$/.test(line)) {
      const words = line.split(/\s+/);
      if (words.length >= 1 && words.length <= 4) {
        return line;
      }
    }
  }

  return undefined;
}

function extractSection(text: string, header: RegExp): string[] | undefined {
  const lines = text.split(/\r?\n/);
  const startIdx = lines.findIndex(l => header.test(l.trim().toLowerCase()));
  if (startIdx === -1) return undefined;
  const rest = lines.slice(startIdx + 1);
  const stopIdx = rest.findIndex(l =>
    /^(skills|education|experience|projects|work|summary|certifications|achievements|background|history|contact|references|interests|hobbies)\b/i.test(
      l.trim()
    )
  );
  const sectionLines = stopIdx === -1 ? rest : rest.slice(0, stopIdx);
  return sectionLines
    .map(l => l.replace(/^[−\-•\s]+/, "").trim())
    .filter(Boolean)
    .slice(0, 30);
}

function extractSkills(text: string): string[] | undefined {
  const skillsSection = extractSection(text, /^(skills|technical skills|technologies|tools|programming languages)\b/i);
  if (skillsSection && skillsSection.length) {
    const combined = skillsSection.join(", ");
    return combined
      .split(/[•,\|\n]/)
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, 50);
  }

  // Enhanced skill detection with more patterns
  const skillPatterns = [
    // Programming languages
    /\b(JavaScript|TypeScript|React|Node\.?js|Python|Java|C\+\+|C#|Go|Rust|PHP|Ruby|Swift|Kotlin|Scala|R|MATLAB)\b/gi,
    // Web technologies
    /\b(HTML|CSS|Tailwind|Bootstrap|SASS|SCSS|jQuery|Angular|Vue\.?js|Next\.?js|Nuxt\.?js|Express|Django|Flask|FastAPI|Laravel|Spring|ASP\.NET)\b/gi,
    // Databases
    /\b(SQL|NoSQL|MySQL|PostgreSQL|MongoDB|Redis|Elasticsearch|Oracle|SQLite|MariaDB)\b/gi,
    // Cloud & DevOps
    /\b(AWS|GCP|Azure|Docker|Kubernetes|Jenkins|GitLab|GitHub|Terraform|Ansible|CI\/CD)\b/gi,
    // Design tools
    /\b(Figma|Photoshop|Illustrator|Sketch|Adobe|Canva|InVision|Zeplin)\b/gi,
    // Other common skills
    /\b(Git|Linux|Windows|macOS|Agile|Scrum|JIRA|Confluence|Slack|Microsoft Office|Excel|PowerPoint)\b/gi
  ];

  const allSkills = new Set<string>();
  skillPatterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      matches.forEach(match => allSkills.add(match.trim()));
    }
  });

  return allSkills.size > 0 ? Array.from(allSkills) : undefined;
}

// ---------- PDF Extraction ----------
async function extractPdfText(buffer: Buffer): Promise<string> {
  // Try pdf-parse first (more reliable for most PDFs)
  try {
    console.log("Attempting PDF parsing with pdf-parse...");
    // Dynamic import to avoid build issues
    const pdfParseModule = await import("pdf-parse");
    const parse = pdfParseModule.default || pdfParseModule;

    // cast to any to handle potential type mismatches
    const result = await (parse as any)(buffer);
    const text = result.text || "";
    console.log("PDF-parse text extracted, length:", text.length);

    if (text.trim().length > 10) {
      return text;
    }
    console.log("pdf-parse result was too short. Trying fallback...");
  } catch (e) {
    console.log("pdf-parse failed, trying pdf2json...", (e as Error).message);
  }

  // Fallback to pdf2json
  try {
    console.log("Attempting PDF parsing with pdf2json...");
    const mod: any = await import("pdf2json");
    const PDFParser = mod.default || mod;

    return await new Promise((resolve, reject) => {
      const pdfParser = new PDFParser(null, 1); // 1 = raw text

      pdfParser.on("pdfParser_dataError", (err: any) => {
        console.error("PDF2JSON error:", err);
        resolve(""); // Resolve empty to avoid crashing, caller handles empty text
      });

      pdfParser.on("pdfParser_dataReady", () => {
        const text = pdfParser.getRawTextContent() || "";
        // Basic cleanup of pdf2json output
        const cleanText = text.replace(/------/g, "").trim();
        console.log("PDF2JSON text extracted, length:", cleanText.length);
        resolve(cleanText);
      });

      try {
        pdfParser.parseBuffer(buffer);
      } catch (err) {
        console.error("PDF2JSON parseBuffer threw:", err);
        resolve("");
      }
    });
  } catch (e) {
    console.error("All PDF parsing methods failed:", e);
    return "";
  }
}

// ---------- Main ----------
// ---------- DOCX Extraction ----------
async function extractDocxText(buffer: Buffer): Promise<string> {
  try {
    console.log("Attempting DOCX parsing with mammoth...");
    const mammoth = await import("mammoth");
    const result: any = await mammoth.extractRawText({ buffer });
    const text = result.value || "";
    console.log("Mammoth text extracted, length:", text.length);

    if (result.messages && result.messages.length > 0) {
      console.log("Mammoth messages:", result.messages);
    }

    return text;
  } catch (e) {
    console.error("DOCX parsing failed:", e);
    throw new Error("Could not extract text from DOCX file.");
  }
}

// ---------- Main ----------
export async function parseResume(file: File | Blob): Promise<ParsedResume> {
  const type = (file as File).type || "";
  const name = (file as File).name || "";
  const lowerName = name.toLowerCase();
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  console.log("Parsing file:", { type, name, size: arrayBuffer.byteLength });

  let text = "";

  // 1. Extract Text based on file type
  if (type === "application/pdf" || lowerName.endsWith(".pdf")) {
    text = await extractPdfText(buffer);
  } else if (
    type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    lowerName.endsWith(".docx")
  ) {
    text = await extractDocxText(buffer);
  } else if (type === "text/plain" || lowerName.endsWith(".txt")) {
    text = buffer.toString("utf-8");
  } else {
    // Try to treat as text if type is unknown but file exists
    console.warn("Unknown file type, attempting to read as text:", type);
    text = buffer.toString("utf-8");
  }

  // Handle empty text specifically for scanned PDFs
  if (!text || text.trim().length === 0) {
    if (lowerName.endsWith(".pdf")) {
      throw new Error("Could not extract text from this PDF. It might be a scanned image or password protected. Please convert it to a text-based PDF or DOCX.");
    }
    throw new Error("Extracted text is empty. The file might be corrupted or empty.");
  }

  console.log("Text extraction complete. Length:", text.length);

  // 2. Extract Fields from Text
  const email = extractEmail(text);
  const phone = extractPhone(text);
  const extractedName = extractName(text);

  // Use file name as fallback name if extraction fails or looks like a file name
  const finalName = extractedName || name.replace(/\.(pdf|docx|txt)$/i, "").replace(/[_-]/g, " ");

  const skills = extractSkills(text);
  const education = extractSection(text, /^(education|academic|background|qualifications)\b/i);
  const experience = extractSection(text, /^(experience|employment|work history|professional experience)\b/i);

  const result: ParsedResume = {
    name: finalName,
    email,
    phone,
    skills,
    education,
    experience,
    rawText: text, // Return raw text if needed for debugging or AI analysis
  };

  console.log("Extraction results:", {
    name: result.name,
    email: result.email,
    phone: result.phone,
    skillsCount: result.skills?.length || 0,
    educationCount: result.education?.length || 0,
    experienceCount: result.experience?.length || 0
  });

  return result;
}
