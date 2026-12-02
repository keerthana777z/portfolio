import { ArrowUp } from "lucide-react";
import { profile } from "@/data";
import { scrollToId } from "@/lib/scroll";

const Footer = () => {
  return (
    <footer className="border-t">
      <div className="container-x flex items-center justify-between gap-4 py-6 font-mono text-[0.7rem] text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {profile.fullName} · built with React + Tailwind
        </p>
        <button
          onClick={() => scrollToId("home")}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          top <ArrowUp className="h-3 w-3" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
