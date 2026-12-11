import type { APIRoute } from "astro";
import levels from "../data/levels.json";
import { FAQ, HELP_FAQ } from "../data/faq";
import { BETA_MODE, INSTALL_URL, SUPPORT_EMAIL } from "../data/site";

/** A plain Markdown summary of the site for AI agents and LLM crawlers (llmstxt.org). */
export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL("https://arithmetick.rachelkenyani.com")).origin;
  const grades = levels
    .map(
      (g) =>
        `### Grade ${g.grade}\n` +
        g.levels.map((l) => `- ${l.n}. ${l.title}: ${l.eq}${l.quest ? " (Move & Play, away from the screen)" : ""}`).join("\n"),
    )
    .join("\n\n");
  const body = `# ArithmeTick

> Turn screen time into maths confidence. A maths app for Kenyan children in Grades 1 to 3 (ages 6 to 9) on Android, built on Kenya's Competency-Based Curriculum (CBC). Brijo the owl reads every instruction aloud, children count real things like bottle tops and mangoes, and a grown-up joins in for Move & Play activities. Free during the beta, no ads, made in Nairobi, Kenya.

- Install: ${BETA_MODE ? `[Join the closed beta](${INSTALL_URL}) (the Play listing opens only to testers)` : `[Google Play](${INSTALL_URL})`}
- Support: ${SUPPORT_EMAIL}

## Pages

- [For families](${origin}/): what the app is and who it is for
- [How it works](${origin}/how-it-works): every level, grade by grade, and the eight skills
- [Our story](${origin}/our-story): why ArithmeTick exists, the research behind it and the design principles
- [Join the beta](${origin}/beta): how to become a tester and install the app
- [Contact](${origin}/contact): install link and support email
- [Privacy Policy](${origin}/privacy): what is collected and why
- [Terms of Use](${origin}/terms)
- [Accessibility](${origin}/accessibility): what works for children with disabilities, and what does not yet
- [Delete your account](${origin}/delete-account)

## Questions parents ask

${[...FAQ, ...HELP_FAQ].map((f) => `**${f.question}** ${f.answer}`).join("\n\n")}

## Every level

${grades}
`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
