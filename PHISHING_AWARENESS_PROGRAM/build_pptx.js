const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.3" x 7.5"

// ---- Palette: "Digital Deception" ----
const NAVY = "0B1F3A";       // primary — trust, security, dominant
const OFFWHITE = "F4F4F4";   // secondary — clean content backgrounds
const ALERT = "E63946";      // accent — danger, red flags
const TEAL = "2EC4B6";       // supporting — verified/safe cues
const INK = "1A1A2E";        // body text on light bg
const MUTED = "6C7A93";      // captions / muted text

const TITLE_FONT = "Cambria";
const BODY_FONT = "Calibri";

function addFooter(slide, pageNum) {
  slide.addText("CodSoft Cyber Security Internship  •  Phishing Awareness Program", {
    x: 0.5, y: 7.15, w: 9, h: 0.3, fontFace: BODY_FONT, fontSize: 9, color: MUTED, align: "left",
  });
  slide.addText(String(pageNum), {
    x: 12.4, y: 7.15, w: 0.4, h: 0.3, fontFace: BODY_FONT, fontSize: 9, color: MUTED, align: "right",
  });
}

function iconCircle(slide, x, y, d, fillColor, symbol, symbolColor) {
  slide.addShape("ellipse", { x, y, w: d, h: d, fill: { color: fillColor }, line: { type: "none" } });
  slide.addText(symbol, {
    x, y, w: d, h: d, align: "center", valign: "middle",
    fontFace: BODY_FONT, fontSize: d * 28, bold: true, color: symbolColor,
  });
}

// =========================================================
// SLIDE 1 — Title
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: NAVY };

  slide.addShape("rect", { x: 0, y: 0, w: 13.33, h: 7.5, fill: { color: NAVY }, line: { type: "none" } });

  // Decorative faint "@" watermark shapes suggesting email/deception motif
  slide.addText("@", {
    x: 9.6, y: 0.2, w: 4.2, h: 4.2, fontFace: TITLE_FONT, fontSize: 340, bold: true,
    color: "132A4D", align: "center", valign: "middle",
  });

  slide.addText("PHISHING AWARENESS", {
    x: 0.8, y: 2.5, w: 9.5, h: 1.1, fontFace: TITLE_FONT, bold: true, fontSize: 44, color: OFFWHITE,
  });
  slide.addText("PROGRAM", {
    x: 0.8, y: 3.35, w: 9.5, h: 1.0, fontFace: TITLE_FONT, bold: true, fontSize: 44, color: ALERT,
  });
  slide.addText("Recognizing, resisting, and reporting social engineering attacks", {
    x: 0.82, y: 4.35, w: 8.5, h: 0.5, fontFace: BODY_FONT, fontSize: 16, color: "AAB8CE", italic: true,
  });

  slide.addShape("rect", { x: 0.82, y: 5.1, w: 0.5, h: 0.04, fill: { color: TEAL }, line: { type: "none" } });

  slide.addText("CodSoft Cyber Security Internship", {
    x: 0.8, y: 6.6, w: 6, h: 0.4, fontFace: BODY_FONT, fontSize: 13, color: MUTED,
  });
}

// =========================================================
// SLIDE 2 — What is Phishing?
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: OFFWHITE };

  slide.addText("What Is Phishing?", { x: 0.6, y: 0.45, w: 8, h: 0.7, fontFace: TITLE_FONT, bold: true, fontSize: 32, color: NAVY });

  slide.addText(
    "Phishing is a social engineering attack where a criminal impersonates a trusted contact or organization to trick a person into revealing credentials, financial details, or installing malware.",
    { x: 0.6, y: 1.35, w: 6.9, h: 1.6, fontFace: BODY_FONT, fontSize: 15, color: INK, lineSpacingMultiple: 1.25 }
  );

  const points = [
    ["Deceptive Sender", "Impersonates a bank, employer, vendor, or colleague"],
    ["Urgency & Fear", "Pressures the target to act before thinking"],
    ["A Hidden Payoff", "Steals credentials, money, or installs malware"],
  ];
  let py = 3.2;
  points.forEach(([h, d]) => {
    iconCircle(slide, 0.6, py, 0.45, NAVY, "!", OFFWHITE);
    slide.addText(h, { x: 1.25, y: py - 0.05, w: 6, h: 0.35, fontFace: BODY_FONT, bold: true, fontSize: 15, color: NAVY });
    slide.addText(d, { x: 1.25, y: py + 0.28, w: 6.2, h: 0.4, fontFace: BODY_FONT, fontSize: 12.5, color: MUTED });
    py += 0.95;
  });

  // Right side stat callout card
  slide.addShape("roundRect", { x: 8.05, y: 1.3, w: 4.6, h: 5.2, rectRadius: 0.12, fill: { color: NAVY }, line: { type: "none" } });
  slide.addText("#1", { x: 8.05, y: 1.75, w: 4.6, h: 1.3, align: "center", fontFace: TITLE_FONT, bold: true, fontSize: 72, color: TEAL });
  slide.addText("initial access method used\nin reported data breaches\nglobally, year after year", {
    x: 8.35, y: 3.05, w: 4.0, h: 1.3, align: "center", fontFace: BODY_FONT, fontSize: 14, color: OFFWHITE, lineSpacingMultiple: 1.3,
  });
  slide.addShape("line", { x: 8.55, y: 4.55, w: 3.6, h: 0, line: { color: "3A5680", width: 1 } });
  slide.addText("Almost every major breach traces back to one convincing message opened at the wrong moment.", {
    x: 8.35, y: 4.8, w: 4.0, h: 1.5, align: "center", fontFace: BODY_FONT, italic: true, fontSize: 12, color: "AAB8CE", lineSpacingMultiple: 1.3,
  });

  addFooter(slide, 2);
}

// =========================================================
// SLIDE 3 — Spotting a Suspicious Email
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: OFFWHITE };

  slide.addText("Anatomy of a Suspicious Email", { x: 0.6, y: 0.45, w: 10, h: 0.7, fontFace: TITLE_FONT, bold: true, fontSize: 30, color: NAVY });
  slide.addText("Five red flags to check before you click, reply, or download", {
    x: 0.6, y: 1.05, w: 9, h: 0.4, fontFace: BODY_FONT, fontSize: 13, italic: true, color: MUTED,
  });

  const flags = [
    ["Mismatched sender address", "Display name looks right, but the actual email domain is slightly off (e.g. paypa1.com)"],
    ["Urgent or threatening tone", "\"Your account will be suspended in 24 hours\" — designed to stop you from thinking"],
    ["Generic greeting", "\"Dear Customer\" instead of your actual name — real institutions usually personalize"],
    ["Suspicious links", "Hover before clicking — the visible text rarely matches the real destination URL"],
    ["Unexpected attachments", "Invoices, shipping labels, or documents you never requested"],
  ];

  let fy = 1.7;
  flags.forEach(([h, d], i) => {
    const col = i % 2 === 0 ? 0.6 : 6.85;
    const row = Math.floor(i / 2);
    const y = 1.7 + row * 1.55;
    slide.addShape("roundRect", { x: col, y, w: 6.0, h: 1.35, rectRadius: 0.1, fill: { color: "FFFFFF" }, line: { color: "E1E5EC", width: 1 } });
    iconCircle(slide, col + 0.2, y + 0.2, 0.5, ALERT, "✕", "FFFFFF");
    slide.addText(h, { x: col + 0.9, y: y + 0.12, w: 4.9, h: 0.4, fontFace: BODY_FONT, bold: true, fontSize: 13.5, color: NAVY });
    slide.addText(d, { x: col + 0.9, y: y + 0.5, w: 4.9, h: 0.75, fontFace: BODY_FONT, fontSize: 10.5, color: MUTED, lineSpacingMultiple: 1.2 });
  });

  addFooter(slide, 3);
}

// =========================================================
// SLIDE 4 — Fake Login Pages & Fraudulent Websites
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: NAVY };

  slide.addText("Fake Login Pages & Fraudulent Websites", {
    x: 0.6, y: 0.45, w: 11, h: 0.7, fontFace: TITLE_FONT, bold: true, fontSize: 28, color: OFFWHITE,
  });
  slide.addText("A padlock icon means the connection is encrypted — not that the site is trustworthy", {
    x: 0.6, y: 1.05, w: 10, h: 0.4, fontFace: BODY_FONT, fontSize: 13, italic: true, color: "AAB8CE",
  });

  // Legit browser bar mock
  slide.addShape("roundRect", { x: 0.6, y: 1.75, w: 5.7, h: 4.6, rectRadius: 0.1, fill: { color: "FFFFFF" }, line: { type: "none" } });
  slide.addShape("roundRect", { x: 0.9, y: 2.05, w: 5.1, h: 0.5, rectRadius: 0.25, fill: { color: "F0F2F5" }, line: { type: "none" } });
  iconCircle(slide, 1.0, 2.15, 0.3, TEAL, "✓", "FFFFFF");
  slide.addText("https://accounts.google.com/signin", {
    x: 1.4, y: 2.1, w: 4.4, h: 0.4, fontFace: BODY_FONT, fontSize: 11, color: INK, valign: "middle",
  });
  slide.addText("LEGITIMATE", { x: 0.9, y: 2.65, w: 5.1, h: 0.35, fontFace: BODY_FONT, bold: true, fontSize: 12, color: TEAL });
  slide.addText(
    "• Domain exactly matches the real company\n• Subdomain structure is standard\n• No extra words or characters before .com",
    { x: 0.95, y: 3.15, w: 5.0, h: 2.9, fontFace: BODY_FONT, fontSize: 11.5, color: INK, lineSpacingMultiple: 1.5 }
  );

  // Fake browser bar mock
  slide.addShape("roundRect", { x: 6.95, y: 1.75, w: 5.78, h: 4.6, rectRadius: 0.1, fill: { color: "FFFFFF" }, line: { type: "none" } });
  slide.addShape("roundRect", { x: 7.25, y: 2.05, w: 5.18, h: 0.5, rectRadius: 0.25, fill: { color: "F0F2F5" }, line: { type: "none" } });
  iconCircle(slide, 7.35, 2.15, 0.3, ALERT, "✕", "FFFFFF");
  slide.addText("https://accounts-google-secure.com/signin", {
    x: 7.75, y: 2.1, w: 4.6, h: 0.4, fontFace: BODY_FONT, fontSize: 10.5, color: INK, valign: "middle",
  });
  slide.addText("FRAUDULENT", { x: 7.25, y: 2.65, w: 5.1, h: 0.35, fontFace: BODY_FONT, bold: true, fontSize: 12, color: ALERT });
  slide.addText(
    "• Real brand name used as a decoy word, not the domain\n• Extra words like \"secure\" or \"verify\" added to look official\n• Often paired with a newly registered, unfamiliar domain",
    { x: 7.3, y: 3.15, w: 5.3, h: 2.9, fontFace: BODY_FONT, fontSize: 11.5, color: INK, lineSpacingMultiple: 1.5 }
  );

  addFooter(slide, 4);
}

// =========================================================
// SLIDE 5 — Social Engineering Techniques
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: OFFWHITE };

  slide.addText("Common Social Engineering Techniques", {
    x: 0.6, y: 0.45, w: 11, h: 0.7, fontFace: TITLE_FONT, bold: true, fontSize: 28, color: NAVY,
  });

  const techniques = [
    ["Spear Phishing", "A message tailored to one specific person, often using details found on social media or company sites"],
    ["Vishing", "Voice phishing — a phone call impersonating IT support, a bank, or an executive to extract information"],
    ["Smishing", "Phishing delivered by SMS text, often with a shortened link and a fabricated delivery or account alert"],
    ["Pretexting", "The attacker invents a believable scenario — a fake audit, vendor, or emergency — to justify their request"],
    ["Baiting", "Dangling something appealing, like a free download or a USB drive left in a parking lot, to trigger a click"],
    ["Business Email Compromise", "Impersonating an executive to pressure a finance team into an urgent wire transfer"],
  ];

  let tx = 0.6, ty = 1.5;
  techniques.forEach(([h, d], i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.6 + col * 4.15;
    const y = 1.5 + row * 2.65;
    slide.addShape("roundRect", { x, y, w: 3.85, h: 2.4, rectRadius: 0.1, fill: { color: NAVY }, line: { type: "none" } });
    slide.addText(String(i + 1).padStart(2, "0"), {
      x: x + 0.25, y: y + 0.18, w: 1, h: 0.5, fontFace: TITLE_FONT, bold: true, fontSize: 22, color: TEAL,
    });
    slide.addText(h, { x: x + 0.25, y: y + 0.72, w: 3.35, h: 0.55, fontFace: BODY_FONT, bold: true, fontSize: 14.5, color: OFFWHITE });
    slide.addText(d, { x: x + 0.25, y: y + 1.28, w: 3.35, h: 1.0, fontFace: BODY_FONT, fontSize: 10.5, color: "C3CDE0", lineSpacingMultiple: 1.25 });
  });

  addFooter(slide, 5);
}

// =========================================================
// SLIDE 6 — Case Study 1
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: OFFWHITE };

  slide.addText("Case Study", { x: 0.6, y: 0.45, w: 6, h: 0.5, fontFace: BODY_FONT, bold: true, fontSize: 14, color: ALERT });
  slide.addText("The Fake Vendor That Fooled Two Tech Giants", {
    x: 0.6, y: 0.85, w: 10.5, h: 0.7, fontFace: TITLE_FONT, bold: true, fontSize: 26, color: NAVY,
  });

  slide.addShape("roundRect", { x: 0.6, y: 1.75, w: 12.1, h: 1.0, rectRadius: 0.1, fill: { color: NAVY }, line: { type: "none" } });
  slide.addText("2013–2015", { x: 0.9, y: 1.75, w: 2.5, h: 1.0, valign: "middle", fontFace: TITLE_FONT, bold: true, fontSize: 24, color: TEAL });
  slide.addText("Over $100 million routed to attacker-controlled accounts before detection", {
    x: 3.4, y: 1.75, w: 8.9, h: 1.0, valign: "middle", fontFace: BODY_FONT, fontSize: 14, color: OFFWHITE, italic: true,
  });

  slide.addText(
    "An attacker registered a company name nearly identical to a real hardware supplier both companies worked with, then sent convincing fake invoices and payment requests to employees over an extended period. Because the emails referenced real projects and used a familiar-looking domain, staff processed the payments as routine vendor transactions.",
    { x: 0.6, y: 3.05, w: 6.8, h: 3.6, fontFace: BODY_FONT, fontSize: 13.5, color: INK, lineSpacingMultiple: 1.35 }
  );

  slide.addShape("roundRect", { x: 7.75, y: 3.05, w: 4.95, h: 3.6, rectRadius: 0.1, fill: { color: "FFFFFF" }, line: { color: "E1E5EC", width: 1 } });
  slide.addText("Key Takeaway", { x: 8.0, y: 3.25, w: 4.4, h: 0.4, fontFace: BODY_FONT, bold: true, fontSize: 13, color: ALERT });
  slide.addText(
    "Always verify payment or invoice changes through a second channel — a phone call to a known number, not a reply to the email itself. Attackers exploit routine, high-trust processes precisely because they aren't questioned.",
    { x: 8.0, y: 3.7, w: 4.4, h: 2.7, fontFace: BODY_FONT, fontSize: 12.5, color: INK, lineSpacingMultiple: 1.35 }
  );

  addFooter(slide, 6);
}

// =========================================================
// SLIDE 7 — Case Study 2
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: OFFWHITE };

  slide.addText("Case Study", { x: 0.6, y: 0.45, w: 6, h: 0.5, fontFace: BODY_FONT, bold: true, fontSize: 14, color: ALERT });
  slide.addText("One Phone Call, Dozens of Verified Accounts", {
    x: 0.6, y: 0.85, w: 10.5, h: 0.7, fontFace: TITLE_FONT, bold: true, fontSize: 26, color: NAVY,
  });

  slide.addShape("roundRect", { x: 0.6, y: 1.75, w: 12.1, h: 1.0, rectRadius: 0.1, fill: { color: NAVY }, line: { type: "none" } });
  slide.addText("2020", { x: 0.9, y: 1.75, w: 2.5, h: 1.0, valign: "middle", fontFace: TITLE_FONT, bold: true, fontSize: 24, color: TEAL });
  slide.addText("High-profile verified accounts hijacked in a single coordinated attack", {
    x: 3.4, y: 1.75, w: 8.9, h: 1.0, valign: "middle", fontFace: BODY_FONT, fontSize: 14, color: OFFWHITE, italic: true,
  });

  slide.addText(
    "Attackers called employees at a major social media company, posing as internal IT support during a period when many staff worked remotely. By sounding credible and referencing real internal tools, they persuaded targets to enter credentials into a fake internal login page, which handed over access to internal admin systems.",
    { x: 0.6, y: 3.05, w: 6.8, h: 3.6, fontFace: BODY_FONT, fontSize: 13.5, color: INK, lineSpacingMultiple: 1.35 }
  );

  slide.addShape("roundRect", { x: 7.75, y: 3.05, w: 4.95, h: 3.6, rectRadius: 0.1, fill: { color: "FFFFFF" }, line: { color: "E1E5EC", width: 1 } });
  slide.addText("Key Takeaway", { x: 8.0, y: 3.25, w: 4.4, h: 0.4, fontFace: BODY_FONT, bold: true, fontSize: 13, color: ALERT });
  slide.addText(
    "Voice calls feel more trustworthy than email, which is exactly why vishing works. No legitimate IT team will ever ask you to type your password into a page they linked you to over the phone.",
    { x: 8.0, y: 3.7, w: 4.4, h: 2.7, fontFace: BODY_FONT, fontSize: 12.5, color: INK, lineSpacingMultiple: 1.35 }
  );

  addFooter(slide, 7);
}

// =========================================================
// SLIDE 8 — Practical Security Tips
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: NAVY };

  slide.addText("Practical Tips to Stay Safe", {
    x: 0.6, y: 0.45, w: 10, h: 0.7, fontFace: TITLE_FONT, bold: true, fontSize: 30, color: OFFWHITE,
  });

  const tips = [
    "Hover over links before clicking to preview the real destination URL",
    "Verify unexpected requests through a separate, known channel (phone, official app)",
    "Enable multi-factor authentication on every account that offers it",
    "Never reuse passwords — a breach on one site shouldn't compromise another",
    "Check the sender's actual email address, not just the display name",
    "When in doubt, don't click — go to the site directly by typing the URL yourself",
  ];

  let ty = 1.6;
  tips.forEach((t, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.6 + col * 6.2;
    const y = 1.6 + row * 1.55;
    iconCircle(slide, x, y, 0.5, TEAL, "✓", NAVY);
    slide.addText(t, { x: x + 0.7, y: y - 0.03, w: 5.3, h: 1.2, fontFace: BODY_FONT, fontSize: 13, color: OFFWHITE, lineSpacingMultiple: 1.3, valign: "middle" });
  });

  addFooter(slide, 8);
}

// =========================================================
// SLIDE 9 — Quick Quiz
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: OFFWHITE };

  slide.addText("Test Yourself", { x: 0.6, y: 0.45, w: 8, h: 0.7, fontFace: TITLE_FONT, bold: true, fontSize: 30, color: NAVY });
  slide.addText("Try the interactive quiz in the companion web training module for instant scoring", {
    x: 0.6, y: 1.1, w: 10, h: 0.4, fontFace: BODY_FONT, fontSize: 13, italic: true, color: MUTED,
  });

  const questions = [
    "Q1. An email from \u201caccounts@paypa1-secure.com\u201d asks you to confirm your password immediately. What's the first red flag?",
    "Q2. Your \u201cIT department\u201d calls asking you to read back a one-time login code. What should you do?",
    "Q3. A padlock icon appears in the address bar of a login page. Does that guarantee the site is legitimate?",
  ];

  let qy = 1.85;
  questions.forEach((q) => {
    slide.addShape("roundRect", { x: 0.6, y: qy, w: 12.1, h: 1.35, rectRadius: 0.1, fill: { color: "FFFFFF" }, line: { color: "E1E5EC", width: 1 } });
    slide.addText(q, { x: 0.9, y: qy + 0.15, w: 11.5, h: 1.05, fontFace: BODY_FONT, fontSize: 13.5, color: INK, valign: "middle", lineSpacingMultiple: 1.3 });
    qy += 1.6;
  });

  addFooter(slide, 9);
}

// =========================================================
// SLIDE 10 — Closing
// =========================================================
{
  const slide = pres.addSlide();
  slide.background = { color: NAVY };

  slide.addText("@", {
    x: -0.6, y: 2.5, w: 4.2, h: 4.2, fontFace: TITLE_FONT, fontSize: 340, bold: true,
    color: "132A4D", align: "center", valign: "middle",
  });

  slide.addText("Stay Alert. Verify Before You Trust.", {
    x: 0.8, y: 2.6, w: 10.5, h: 1.0, fontFace: TITLE_FONT, bold: true, fontSize: 34, color: OFFWHITE,
  });
  slide.addText("Phishing succeeds by exploiting trust and urgency — not technical weaknesses.\nSlowing down for ten seconds is often the entire defense.", {
    x: 0.82, y: 3.6, w: 9.5, h: 1.0, fontFace: BODY_FONT, fontSize: 15, color: "AAB8CE", italic: true, lineSpacingMultiple: 1.4,
  });

  slide.addShape("rect", { x: 0.82, y: 4.9, w: 0.5, h: 0.04, fill: { color: TEAL }, line: { type: "none" } });

  slide.addText("Prepared by Suvendu  •  CodSoft Cyber Security Internship  •  #codsoft #cybersecurity", {
    x: 0.8, y: 6.7, w: 9, h: 0.4, fontFace: BODY_FONT, fontSize: 12, color: MUTED,
  });
}

pres.writeFile({ fileName: "Phishing_Awareness_Program.pptx" }).then(() => {
  console.log("done");
});