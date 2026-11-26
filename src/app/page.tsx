import { profile } from "@/data/profile";
import { hasResume } from "@/lib/resume";
import { sections } from "@/lib/sections";
import { siteUrl } from "@/lib/site";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { LogoSprite } from "@/components/TechLogos";
import { ChatWidget } from "@/components/ChatWidget";
import { CHAT_LIMITS, starterQuestions } from "@/lib/assistant";

/** schema.org Person data for search engines. */
function personJsonLd() {
  const current = profile.experience.find((j) => j.end === null);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.seo.description,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    sameAs: [profile.links.linkedin, profile.links.github].filter(Boolean),
    ...(current && { worksFor: { "@type": "Organization", name: current.company } }),
    alumniOf: profile.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    knowsAbout: profile.skills.flatMap((g) => g.items),
  };
}

export default function Home() {
  const showResume = hasResume();
  // Section number = position among the sections actually shown.
  const n = (id: string) => sections.findIndex((s) => s.id === id) + 1;
  const visible = (id: string) => n(id) > 0;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <LogoSprite />
      <Hero showResume={showResume} />
      {visible("about") && <About index={n("about")} />}
      {visible("experience") && <Experience index={n("experience")} />}
      {visible("projects") && <Projects index={n("projects")} />}
      {visible("skills") && <Skills index={n("skills")} />}
      {visible("education") && <Education index={n("education")} />}
      <Contact index={n("contact")} showResume={showResume} />
      <ChatWidget
        firstName={profile.name.split(/\s+/)[0]}
        starters={starterQuestions()}
        maxChars={CHAT_LIMITS.maxMessageChars}
        maxHistory={CHAT_LIMITS.maxHistory}
      />
    </>
  );
}
