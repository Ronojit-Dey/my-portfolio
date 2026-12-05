"use client";

import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { trackEvent } from "@/lib/gtag";
import Button from "@/ui/Button";
import Link from "next/link";

const navLinks = [
  { href: "/#stack", label: "STACK" },
  { href: "/#experience", label: "EXPERIENCE" },
  { href: "/#projects", label: "PROJECTS" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "CONTACT" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-4 z-50 px-4 md:px-margin-md">
      <nav className="max-w-container-max mx-auto bg-white border-4 border-black shadow-neo">
        <div className="flex justify-between items-center w-full px-6 py-3">
          <a href="/" className="flex items-center gap-2 shrink-0">
            <span className="font-display text-headline-md font-black uppercase tracking-tighter">
              RANAJIT_DEY
            </span>
          </a>

          {/* Desktop Navigation Links (Switched md: to lg: to prevent iPad overlap) */}
          <div className="hidden lg:flex gap-margin-md items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-button-text uppercase text-on-surface hover:text-primary-container transition-colors"
              >
                {link.label}
              </a>
            ))}

            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 border-2 border-black bg-[#FF5C00] px-3 py-1 font-display text-button-text uppercase text-white shadow-neo-sm transition-transform active:translate-x-1 active:translate-y-1 active:shadow-neo-none"
            >
              DOSSIER
              <span className="border border-black bg-black px-1.5 py-0.5 text-[10px] leading-none text-[#24fde8]">
                3D
              </span>
            </Link>
          </div>

          {/* Desktop Resume Download Button (Switched md: to lg:) */}
          <Button
            as="a"
            href="/Ranajit_Dey_Resume.pdf"
            download="Ranajit_Dey_Resume.pdf"
            variant="primary"
            size="sm"
            className="hidden lg:inline-flex items-center gap-1.5 shrink-0"
            onClick={() =>
              trackEvent("resume_download", {
                location: "navbar",
                file_name: "Ranajit_Dey_Resume.pdf",
              })
            }
          >
            RESUME
            <Download size={18} strokeWidth={3} />
          </Button>

          {/* Mobile/Tablet Hamburger Trigger (Switched md: to lg:) */}
          <button
            className="lg:hidden border-4 border-black p-2 shadow-neo-sm active:translate-x-1 active:translate-y-1 active:shadow-neo-none"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile/Tablet Dropdown Menu (Switched md: to lg:) */}
        {open && (
          <div className="lg:hidden border-t-4 border-black bg-white flex flex-col p-margin-sm gap-4">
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

            {/* Mobile/Tablet 3D Dossier Route Button */}
            <Link
              href="/resume"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 border-4 border-black bg-[#FF5C00] py-2.5 px-4 font-display text-button-text uppercase text-white shadow-neo-sm transition-transform active:translate-x-1 active:translate-y-1 active:shadow-neo-none"
            >
              DOSSIER
              <span className="border border-black bg-black px-1.5 py-0.5 text-[10px] leading-none text-[#24fde8]">
                3D
              </span>
            </Link>

            {/* Mobile/Tablet Resume Download Button */}
            <Button
              as="a"
              href="/Ranajit_Dey_Resume.pdf"
              download="Ranajit_Dey_Resume.pdf"
              variant="primary"
              size="md"
              className="inline-flex items-center justify-center gap-1.5"
              onClick={() => {
                setOpen(false);
                trackEvent("resume_download", {
                  location: "mobile_menu",
                  file_name: "Ranajit_Dey_Resume.pdf",
                });
              }}
            >
              RESUME
              <Download size={18} strokeWidth={3} />
            </Button>
          </div>
        )}
      </nav>
    </div>
  );
}