import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import Image from "next/image";
import { withBasePath } from "@/lib/base-path";

const facts = [
  { key: "name", label: "이름", value: profile.name },
  { key: "education", label: "학력", value: profile.education },
  { key: "major", label: "전공", value: profile.major },
  { key: "gpa", label: "학점", value: profile.gpa },
  { key: "birth", label: "생년월일", value: profile.birthDate },
  { key: "email", label: "이메일", value: profile.email, href: `mailto:${profile.email}` },
  { key: "github", label: "GitHub", value: profile.githubUrl.replace(/^https?:\/\//, ""), href: profile.githubUrl },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="cli-section">
      <div className="cli-container">
        <SectionHeading id="about-title" title="소개" command="cat about.md" />
        <div className="cli-about-side">
          <figure className="cli-portrait">
            <div className="cli-portrait-frame">
              {profile.photoUrl ? (
                <Image src={withBasePath(profile.photoUrl)} alt={`${profile.name} 프로필 사진`} fill sizes="(max-width: 560px) min(75vw, 240px), min(34vw, 240px)" className="cli-portrait-image" />
              ) : (
                <div className="cli-portrait-placeholder" aria-label="프로필 사진 자리">
                  <span className="cli-portrait-cross" aria-hidden="true">+</span>
                  <span className="cli-portrait-initial" aria-hidden="true">KM</span>
                  <span className="cli-portrait-status">사진 준비 중</span>
                </div>
              )}
            </div>
            <figcaption>profile.jpg <span>01 / identity</span></figcaption>
          </figure>
          <dl className="cli-facts">
            {facts.map(({ key, label, value, href }) => <div className="cli-fact" key={key}>
              <dt>{label}</dt>
              <dd>{href ? <a href={href} target={key === "github" ? "_blank" : undefined} rel={key === "github" ? "noopener noreferrer" : undefined}>{value}</a> : value}</dd>
            </div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
