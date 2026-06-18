"use client";

import { useState, useEffect } from "react";
import { IoCallOutline } from "react-icons/io5";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { RiContactsBook3Fill } from "react-icons/ri";
import {
  HiHome,
  HiInformationCircle,
  HiCog6Tooth,
  HiTag,
  HiQuestionMarkCircle,
  HiPhone,
} from "react-icons/hi2";
const navLinks = [
  { label: "Home", href: "#", active: true, icon: HiHome },
  { label: "About Us", href: "#about", icon: HiInformationCircle },
  { label: "Our Services", href: "#services", icon: HiCog6Tooth },
  { label: "Pricing", href: "#pricing", icon: HiTag },
  { label: "FAQ", href: "#faq", icon: HiQuestionMarkCircle },
  { label: "Contact", href: "#contact", icon: RiContactsBook3Fill },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="section-container py-4">
          <div className="relative flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 shrink-0 z-10">
              <img
                src="/images/logo.png"
                alt="Logo"
                className="
            w-8 h-8
            md:w-10 md:h-10
           object-contain"
              />

              <span
                className="
      text-[22px]
      leading-[32px]
      lg:text-[30px]
      font-bold
      text-[#121212]
    "
              >
                Logo
              </span>
            </a>

            {/* Desktop Nav — centered */}
            <nav className="hidden lg:flex items-center gap-8 xl:gap-10 absolute left-1/2 -translate-x-1/2 text-body-medium text-text-dark">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={
                    link.active
                      ? "text-primary"
                      : "hover:text-primary transition-colors"
                  }
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right — Contact Us + Toggle */}
            <div className="flex items-center gap-3 z-10">
              <button className="hidden md:flex items-center gap-2 bg-white text-[#4356D6] border border-[#4356D6]  hover:text-[#ffffff] text-body-medium px-5 py-3 rounded-lg hover:bg-[#4356D6] transition-colors">
                <IoCallOutline className="text-xl" />
                Contact Us
              </button>

              <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden text-[28px] text-text-dark p-1"
                aria-label="Open menu"
              >
                <HiBars3 />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[60] lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Menu */}
      <aside
        className={`fixed top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center">
            <img
              src="/images/Navlogo.png"
              alt="Logo"
              className="w-[110px] h-auto object-contain"
            />
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-2xl text-text-dark p-1"
            aria-label="Close menu"
          >
            <HiXMark />
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-4 py-4 text-body-medium text-text-dark">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                link.active
                  ? "text-primary bg-purple-light"
                  : "hover:bg-gray-50"
              }`}
            >
              <link.icon className="text-lg shrink-0" />
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="px-6 pt-2">
          <button className="md:hidden w-full flex items-center justify-center gap-2 bg-white text-[#4356D6] border border-[#4356D6] hover:text-[#ffff] text-body-medium py-3 rounded-lg hover:bg-[#4356D6] transition-colors">
            <IoCallOutline className="text-xl" />
            Contact Us
          </button>
        </div>
      </aside>
    </>
  );
}
