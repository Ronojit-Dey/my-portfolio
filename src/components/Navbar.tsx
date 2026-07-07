"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "@/ui/Button";

const navLinks = [
  { href: "#stack", label: "STACK" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#experience", label: "EXPERIENCE" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-surface sticky top-0 z-50 border-b-4 border-black shadow-neo">
      <div className="flex justify-between items-center w-full px-margin-md py-4 max-w-container-max mx-auto">
        <div className="font-display text-headline-md font-black uppercase tracking-tighter">
          ENGINEER_CORE
        </div>

        <div className="hidden md:flex gap-margin-md items-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-button-text uppercase text-on-surface hover:text-primary-container transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              {link.label}
            </a>
          ))}
          <Button as="a" href="#contact" variant="primary" size="md">
            RESUME
          </Button>
        </div>

        <button
          className="md:hidden border-4 border-black p-2 shadow-neo-sm active:translate-x-1 active:translate-y-1 active:shadow-neo-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t-4 border-black bg-white flex flex-col p-margin-sm gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-button-text uppercase"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
