import AboutItems from "@/components/AboutItems";
import CrayonText from "@/components/CrayonText";
import Experience from "@/components/Experience";
import FaceOutro from "@/components/FaceOutro";
import HeroPortrait from "@/components/HeroPortrait";
import HeroReplay from "@/components/HeroReplay";
import Opening from "@/components/Opening";
import Panel from "@/components/Panel";
import Projects from "@/components/Projects";
import SocialLinks from "@/components/SocialLinks";
import TypedText from "@/components/TypedText";

export default function Home() {
  return (
    <>
      <main>
        <Opening />

        <Panel id="hero" label="Introduction" className="hero">
          <h1 className="sr-only">Hi, I&apos;m Hew Jia Jing</h1>
          <HeroReplay>
            <TypedText text="hi, i'm" delay={300} decorative className="hero-hi" />
            <CrayonText text="JIA JING" id="crayon-first" className="hero-first" />
            <TypedText text="cs grad @ monash" delay={1200} keepCaret className="hero-sub" />
            <HeroPortrait />
            <CrayonText text="HEW" id="crayon-last" className="hero-last" />
            <SocialLinks className="hero-social" />
          </HeroReplay>
        </Panel>

        <Panel id="about" label="About me" number="02" className="about">
          <AboutItems />
        </Panel>

        <Panel id="experience" label="Experience" number="03" className="experience">
          <Experience />
        </Panel>

        <Panel id="projects" label="Projects" number="04" className="projects">
          <Projects />
        </Panel>
      </main>

      <FaceOutro />
    </>
  );
}
