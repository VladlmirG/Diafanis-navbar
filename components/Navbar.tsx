"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { MenuIcon } from "./MenuIcon";
import { XIcon } from "./XIcon";
import { InfoIcon } from "./InfoIcon";
import { FolderOpenIcon } from "./FolderOpenIcon";
import { BlocksIcon } from "./BlocksIcon";
import { MailIcon } from "./MailIcon";
import { UserRoundIcon } from "./UserRoundIcon";

import { NavItem } from "./NavItem";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 pt-6">
      <div className="rounded-2xl glass3d text-white">
        <nav className="mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-15">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-semibold tracking-tight flex flex-row items-center">
              <Image src="/logo.png" alt="Logo" width={40} height={36} className="inline-block mr-2 mb-1"/>
              LOGO
            </Link>
          </div>

          {/* ------------------------------------- Desktop Menu -------------------------------------- */}
          <ul className="hidden items-center md:gap-8 lg:gap-15 md:flex">
            <li>
              <NavItem href="#about" icon={InfoIcon}>
                About
              </NavItem>
            </li>

            <li>
              <NavItem href="#projects" icon={FolderOpenIcon}>
                Projects
              </NavItem>
            </li>

            <li>
              <NavItem href="#blog" icon={BlocksIcon}>
                Blog
              </NavItem>
            </li>

            <li>
              <NavItem href="#contact" icon={MailIcon}>
                Contact
              </NavItem>
            </li>

            {/* Signin Button (unchanged) */}
            <li>
              <Link
                href="#signin"
                title="Sign in"
                className="rounded-full bg-linear-to-b from-zinc-400 to-[#778a7b] p-2 text-[#525556] flex justify-center hover:text-white transition"
              >
                <UserRoundIcon />
              </Link>
            </li>
          </ul>

          {/* Mobile Button */}
          {/* <MenuIcon aria-label="Toggle menu" onClick={() => setIsOpen(!isOpen)} className="md:hidden"/> */}
          <button
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center"
          >
           {isOpen ? <XIcon/> : <MenuIcon />}
          </button>
        </nav>

        {/* --------------------------------- Mobile Menu ---------------------------------- */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-200 opacity-100" : "max-h-0 opacity-0"
          } overflow-hidden`}
        >
          <ul className="flex flex-col gap-10 px-4 pb-15 pt-5 justify-center items-center">
            <li>
              <NavItem href="#about" icon={InfoIcon} onClick={() => setIsOpen(false)} iconClassName="scale-125">
                About
              </NavItem>
            </li>

            <li>
              <NavItem href="#projects" icon={FolderOpenIcon} onClick={() => setIsOpen(false)} iconClassName="scale-125">
                Projects
              </NavItem>
            </li>

            <li>
              <NavItem href="#blog" icon={BlocksIcon} onClick={() => setIsOpen(false)} iconClassName="scale-125">
                Blog
              </NavItem>
            </li>

            <li>
              <NavItem href="#contact" icon={MailIcon} onClick={() => setIsOpen(false)} iconClassName="scale-125">
                Contact
              </NavItem>
            </li>

            {/* Mobile Signin Button (unchanged) */}
            <li>
              <Link href="#signin" title="Sign in" className="rounded-full bg-linear-to-b from-zinc-400 to-[#778a7b] p-2 text-[#525556] flex justify-center hover:text-white transition">
                <UserRoundIcon />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
