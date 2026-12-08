import { describe, expect, it } from "vitest";
import { cleanLeadSource, describeLeadSource, escapeHtml, isFresh, leadSourceLabel, sourceOfVisit } from "./leadSource";

const NOW = new Date("2026-12-10T15:00:00Z");
const REELS = "https://www.elixderm.com/contact-us?utm_source=instagram&utm_medium=social&utm_campaign=reels";

describe("sourceOfVisit", () => {
  it("reads the reels' campaign tags and the first page", () => {
    expect(sourceOfVisit(REELS, "https://l.instagram.com/", NOW)).toEqual({
      utmSource: "instagram",
      utmMedium: "social",
      utmCampaign: "reels",
      referrer: "l.instagram.com",
      landingPage: "/contact-us",
      capturedAt: NOW.toISOString(),
    });
  });

  it("credits another site that links to us, without tags", () => {
    expect(sourceOfVisit("https://www.elixderm.com/", "https://www.google.com/", NOW)).toMatchObject({
      referrer: "www.google.com",
      landingPage: "/",
    });
  });

  it("ignores direct visits and clicks within our own site", () => {
    expect(sourceOfVisit("https://www.elixderm.com/contact-us", "", NOW)).toBeNull();
    expect(sourceOfVisit("https://www.elixderm.com/contact-us", "https://elixderm.com/services", NOW)).toBeNull();
    expect(sourceOfVisit("not a url", "", NOW)).toBeNull();
  });
});

describe("cleanLeadSource", () => {
  it("keeps only known text fields, trimmed and capped", () => {
    expect(cleanLeadSource({ utmSource: " instagram ", status: "completed", utmMedium: 5, utmCampaign: "x".repeat(300) })).toEqual({
      utmSource: "instagram",
      utmCampaign: "x".repeat(200),
    });
  });

  it("returns undefined when nothing is usable", () => {
    expect(cleanLeadSource(undefined)).toBeUndefined();
    expect(cleanLeadSource("instagram")).toBeUndefined();
    expect(cleanLeadSource({ utmSource: "  " })).toBeUndefined();
  });
});

describe("isFresh", () => {
  it("credits a source for 30 days", () => {
    expect(isFresh({ capturedAt: "2026-11-12T15:00:00Z" }, NOW)).toBe(true);
    expect(isFresh({ capturedAt: "2026-11-09T15:00:00Z" }, NOW)).toBe(false);
    expect(isFresh({ capturedAt: "not a date" }, NOW)).toBe(false);
    expect(isFresh({}, NOW)).toBe(false);
  });
});

describe("labels", () => {
  it("names the source for Analytics and the email", () => {
    const reels = sourceOfVisit(REELS, "", NOW) ?? undefined;
    expect(leadSourceLabel(reels)).toBe("instagram");
    expect(leadSourceLabel({ referrer: "www.google.com" })).toBe("www.google.com");
    expect(leadSourceLabel(undefined)).toBe("(direct)");
    expect(describeLeadSource(reels)).toBe("instagram / social / reels, landed on /contact-us");
    expect(describeLeadSource({ referrer: "www.google.com", landingPage: "/" })).toBe("From www.google.com, landed on /");
    expect(describeLeadSource(undefined)).toBe("Direct visit or not known");
  });

  it("escapes tags before they go into an email", () => {
    expect(escapeHtml('<a href="x">hi</a> & \'')).toBe("&lt;a href=&quot;x&quot;&gt;hi&lt;/a&gt; &amp; &#39;");
  });
});
