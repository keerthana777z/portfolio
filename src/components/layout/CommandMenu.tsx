import { useEffect } from "react";
import { ArrowRight, Copy, FileText, Folder, Github, Linkedin, Mail, Moon } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { navLinks, profile, projects } from "@/data";
import { toggleTheme } from "@/hooks/use-theme";
import { scrollToId } from "@/lib/scroll";

const CommandMenu = ({
  open,
  setOpen,
  onOpenProject,
}: {
  open: boolean;
  setOpen: (v: boolean | ((p: boolean) => boolean)) => void;
  onOpenProject: (slug: string) => void;
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const run = (fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 120);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Jump to a section, project or action…" />
      <CommandList className="max-h-[380px]">
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {[{ id: "home", label: "Home" }, ...navLinks].map((l) => (
            <CommandItem key={l.id} onSelect={() => run(() => scrollToId(l.id))}>
              <ArrowRight className="mr-2 h-4 w-4" />
              {l.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Projects">
          {projects.map((p) => (
            <CommandItem key={p.slug} value={`project ${p.title}`} onSelect={() => run(() => onOpenProject(p.slug))}>
              <Folder className="mr-2 h-4 w-4" />
              {p.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => run(() => window.open(profile.resume, "_blank"))}>
            <FileText className="mr-2 h-4 w-4" /> Open resume
          </CommandItem>
          <CommandItem onSelect={() => run(() => navigator.clipboard?.writeText(profile.email))}>
            <Copy className="mr-2 h-4 w-4" /> Copy email address
          </CommandItem>
          <CommandItem onSelect={() => run(() => (window.location.href = `mailto:${profile.email}`))}>
            <Mail className="mr-2 h-4 w-4" /> Send an email
          </CommandItem>
          <CommandItem onSelect={() => run(toggleTheme)}>
            <Moon className="mr-2 h-4 w-4" /> Toggle theme
          </CommandItem>
          <CommandItem onSelect={() => run(() => window.open(profile.github, "_blank"))}>
            <Github className="mr-2 h-4 w-4" /> GitHub
            <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run(() => window.open(profile.linkedin, "_blank"))}>
            <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
            <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandMenu;
