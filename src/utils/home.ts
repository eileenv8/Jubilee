import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface WorkItem {
  client: string;
  role: string;
  description: string;
  url: string | null;
}

export interface HomeContent {
  eyebrow: string;
  title: string;
  introMarkdown: string;
  workHeading: string;
  workItems: WorkItem[];
  contactEyebrow: string;
  contactHeading: string;
  contactMarkdown: string;
  contactEmail: string;
  contactSubject: string;
  contactButton: string;
  journalTitle: string;
  journalEyebrow: string;
  colophonLocation: string;
}

interface MarkdownSection {
  heading: string;
  body: string;
}

const HOME_CONTENT_PATH = path.join(process.cwd(), "content/home.md");

const DEFAULT_HOME_CONTENT: HomeContent = {
  eyebrow: "San Francisco · Est. MMXXV",
  title: "Jubilee Studio",
  introMarkdown: [
    "Jubilee Studio is the family creative practice of [Eileen](https://eileen.jubil.ee) and [Calvin](https://calvin.ooo) Jubilee. We partner with independent founders, studios, and community third spaces on brand identity, marketing strategy, and spatial design.",
    "We are also practicing artists and makers — blending old-world craft, generative systems, and tactile physical work across client engagements and private commissions.",
  ].join("\n\n"),
  workHeading: "Selected Work",
  workItems: [
    {
      client: "The Fold",
      role: "Brand Identity & Playground",
      description:
        "Complete brand sprint, visual guidelines, custom logomarks, and an interactive hosted brand playground built for a thriving neighborhood creative community.",
      url: null,
    },
    {
      client: "Cuties",
      role: "Positioning & Growth Sprint",
      description:
        "Focused marketing strategy and campaign sprint helping the founder sharpen her offering and grow into earning her full-time income from the platform.",
      url: null,
    },
    {
      client: "ListList",
      role: "In-House Studio Product",
      description:
        "A joyful, social wishlist and gifting app designed and built under Jubilee Studio for families curating and sharing thoughtful gifts year-round.",
      url: null,
    },
  ],
  contactEyebrow: "Commissions & Sprints",
  contactHeading: "Work With Us",
  contactMarkdown:
    "We take on a focused slate of brand design, marketing strategy, third-space design, and art commissions each season. Write to us with what you’re building.",
  contactEmail: "eileen@jubil.ee",
  contactSubject: "Working with Jubilee Studio",
  contactButton: "Write to eileen@jubil.ee",
  journalTitle: "The Family Journal",
  journalEyebrow: "Letters & Dispatches",
  colophonLocation: "Jubilee Studio · San Francisco",
};

function readStringField(
  data: Record<string, unknown>,
  key: string,
  fallback: string
): string {
  const value = data[key];
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }
  return fallback;
}

function splitSections(markdown: string): MarkdownSection[] {
  const normalized = markdown.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const sections: MarkdownSection[] = [];
  let currentHeading: string | null = null;
  let buffer: string[] = [];

  for (const line of lines) {
    const match = line.match(/^##\s+(.+?)\s*$/);
    if (match) {
      if (currentHeading !== null) {
        sections.push({
          heading: currentHeading,
          body: buffer.join("\n").trim(),
        });
      }
      currentHeading = match[1].trim();
      buffer = [];
    } else if (currentHeading !== null) {
      buffer.push(line);
    }
  }

  if (currentHeading !== null) {
    sections.push({
      heading: currentHeading,
      body: buffer.join("\n").trim(),
    });
  }

  return sections;
}

function parseWorkItems(workBody: string): WorkItem[] {
  if (!workBody.trim()) {
    return [];
  }

  const lines = workBody.split("\n");
  const rawItems: Array<{ heading: string; lines: string[] }> = [];
  let current: { heading: string; lines: string[] } | null = null;

  for (const line of lines) {
    const match = line.match(/^###\s+(.+?)\s*$/);
    if (match) {
      if (current) {
        rawItems.push(current);
      }
      current = { heading: match[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }

  if (current) {
    rawItems.push(current);
  }

  return rawItems.map((item) => {
    const linkMatch = item.heading.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    const client = linkMatch ? linkMatch[1].trim() : item.heading;
    const url = linkMatch ? linkMatch[2].trim() : null;

    const trimmedLines = [...item.lines];
    while (trimmedLines.length > 0 && trimmedLines[0].trim() === "") {
      trimmedLines.shift();
    }
    while (
      trimmedLines.length > 0 &&
      trimmedLines[trimmedLines.length - 1].trim() === ""
    ) {
      trimmedLines.pop();
    }

    let role = "";
    if (trimmedLines.length > 0) {
      const firstLine = trimmedLines[0].trim();
      const roleMatch =
        firstLine.match(/^\*([^*]+)\*$/) || firstLine.match(/^_([^_]+)_$/);
      if (roleMatch) {
        role = roleMatch[1].trim();
        trimmedLines.shift();
      }
    }

    const description = trimmedLines.join("\n").trim();

    return {
      client,
      role,
      description,
      url,
    };
  });
}

export function getHomeContent(): HomeContent {
  if (!fs.existsSync(HOME_CONTENT_PATH)) {
    return DEFAULT_HOME_CONTENT;
  }

  try {
    const rawFile = fs.readFileSync(HOME_CONTENT_PATH, "utf8");
    const { data, content } = matter(rawFile);
    const meta = (data ?? {}) as Record<string, unknown>;
    const sections = splitSections(content);

    const introSection =
      sections.find((s) => /^(studio|intro|introduction)$/i.test(s.heading)) ??
      sections[0];
    const workSection = sections.find((s) =>
      /^(selected work|work|projects)$/i.test(s.heading)
    );
    const contactSection =
      sections.find((s) =>
        /^(work with us|contact|commissions|inquiries)$/i.test(s.heading)
      ) ?? sections[2];

    const parsedWorkItems = workSection ? parseWorkItems(workSection.body) : [];

    return {
      eyebrow: readStringField(meta, "eyebrow", DEFAULT_HOME_CONTENT.eyebrow),
      title: readStringField(meta, "title", DEFAULT_HOME_CONTENT.title),
      introMarkdown:
        introSection?.body || DEFAULT_HOME_CONTENT.introMarkdown,
      workHeading:
        workSection?.heading || DEFAULT_HOME_CONTENT.workHeading,
      workItems:
        parsedWorkItems.length > 0
          ? parsedWorkItems
          : DEFAULT_HOME_CONTENT.workItems,
      contactEyebrow: readStringField(
        meta,
        "contact_eyebrow",
        DEFAULT_HOME_CONTENT.contactEyebrow
      ),
      contactHeading:
        contactSection?.heading || DEFAULT_HOME_CONTENT.contactHeading,
      contactMarkdown:
        contactSection?.body || DEFAULT_HOME_CONTENT.contactMarkdown,
      contactEmail: readStringField(
        meta,
        "contact_email",
        DEFAULT_HOME_CONTENT.contactEmail
      ),
      contactSubject: readStringField(
        meta,
        "contact_subject",
        DEFAULT_HOME_CONTENT.contactSubject
      ),
      contactButton: readStringField(
        meta,
        "contact_button",
        DEFAULT_HOME_CONTENT.contactButton
      ),
      journalTitle: readStringField(
        meta,
        "journal_title",
        DEFAULT_HOME_CONTENT.journalTitle
      ),
      journalEyebrow: readStringField(
        meta,
        "journal_eyebrow",
        DEFAULT_HOME_CONTENT.journalEyebrow
      ),
      colophonLocation: readStringField(
        meta,
        "colophon_location",
        DEFAULT_HOME_CONTENT.colophonLocation
      ),
    };
  } catch (error) {
    console.error("Failed to parse content/home.md:", error);
    return DEFAULT_HOME_CONTENT;
  }
}
