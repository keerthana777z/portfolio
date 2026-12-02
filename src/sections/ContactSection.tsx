import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/common";
import { profile } from "@/data";

const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, note: "in/keerthana4444" },
    { label: "GitHub", href: profile.github, icon: Github, note: "keerthana777z" },
    { label: "Resume", href: profile.resume, icon: FileText, note: "PDF" },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading
          index="08"
          label="Contact"
          title="Open to AI/ML roles, research collaborations and hard problems."
          description="Best way to reach me is email — I usually reply within a day."
        />

        <Reveal>
          <div className="card-surface overflow-hidden">
            <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 font-mono text-sm">
                <span className="text-brand">➜</span> <span className="text-muted-foreground">mail</span>{" "}
                <a href={`mailto:${profile.email}`} className="break-all hover:text-brand">
                  {profile.email}
                </a>
              </div>
              <div className="flex gap-2">
                <button onClick={copy} className="btn-ghost" aria-live="polite">
                  {copied ? <Check className="h-3.5 w-3.5 text-brand" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  <Mail className="h-3.5 w-3.5" /> Email
                </a>
              </div>
            </div>
            <div className="grid sm:grid-cols-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b px-5 py-4 transition-colors last:border-b-0 hover:bg-secondary sm:border-b-0 sm:border-r sm:last:border-r-0"
                >
                  <span className="flex items-center gap-3">
                    <l.icon className="h-4 w-4 text-brand" />
                    <span>
                      <span className="block text-sm font-semibold">{l.label}</span>
                      <span className="block font-mono text-[0.68rem] text-muted-foreground">{l.note}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
