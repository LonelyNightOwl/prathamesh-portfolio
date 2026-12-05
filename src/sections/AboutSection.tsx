import { ArrowUpRight, Camera, Compass, Cpu, Lightbulb } from "lucide-react";
import { profile } from "../data/portfolio";
import SectionHeading from "../components/SectionHeading";

const interests = [
  { icon: Cpu, label: "Agentic & Generative AI" },
  { icon: Lightbulb, label: "Product development" },
  { icon: Compass, label: "Technology consulting" },
  { icon: Camera, label: "Photography & night skies" },
];

export default function AboutSection({ preview = false }: { preview?: boolean }) {
  return (
    <section className="section section-about" id="about" data-reveal>
      <div className="section-shell">
        <SectionHeading
          index="02"
          label="About me"
          title="A builder at the intersection of AI, technology and business."
          aside={preview ? "Engineering, intelligent systems and product thinking." : undefined}
        />
        <div className="about-layout">
          <div className="about-lead">
            <p className="about-quote">
              “I have never been particularly interested in knowing how the story ends.
               I'm more curious about what happens when you turn the page.
               Somewhere between what I know and what I cannot explain, I find my reason to keep exploring.”
            </p>
            <span className="about-signature">{profile.name}</span>
          </div>
          <div className="about-body">
            <p>
              I&apos;m an Electronics and Communication Engineering student
              driven by an insatiable curiosity for how things work, why they matter and how they can be made better.
            </p>
            <p>
              My interests stretch across AI, Engineering, Product development and Business strategy. 
              From building intelligent enterprise solutions to exploring complex business problems, 
              I enjoy moving between disciplines and connecting ideas that others might see as separate.
            </p>
            <p>
              I believe in thinking independently, questioning conventions and pursuing ideas beyond familiar boundaries.
            </p>
            <p>
              Outside technology, I find joy in seeing the world through my camera lens, 
              taking the long way home on my bike, enjoying the peace of open roads, and the beauty of unfamiliar landscapes
              or simply gazing at the night sky, fascinated by everything beyond our world.
            </p>
            <div className="about-links">
              <a className="inline-link" href="#photography">
                Photography & night skies <ArrowUpRight size={14} />
              </a>
              {preview && (
                <a className="inline-link" href="#about">
                  More about me <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="interest-row">
          {interests.map(({ icon: Icon, label }) => (
            <div className="interest-item" key={label}>
              <Icon size={16} strokeWidth={1.6} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
