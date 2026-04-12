"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, Phone, ChevronDown } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { BUSINESS, SERVICES, LOCATIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleDropdownKeyDown(
    e: React.KeyboardEvent,
    setter: (v: boolean) => void,
    current: boolean
  ) {
    if (e.key === "Escape") setter(false);
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setter(!current);
    }
  }

  function handleDropdownBlur(
    e: React.FocusEvent,
    setter: (v: boolean) => void
  ) {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setter(false);
    }
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-shadow duration-200",
        scrolled ? "shadow-md" : "shadow-sm border-b border-[#d1d1d1]",
      )}
    >
      {/* Top bar */}
      <div className="bg-[#2a2a2a] text-white py-1.5 hidden md:block">
        <div className="container mx-auto px-4 flex justify-end items-center gap-6 text-sm">
          <a
            href={BUSINESS.phoneHref}
            className="flex items-center gap-1.5 hover:text-[#e07a30] transition-colors"
            aria-label={`Call us at ${BUSINESS.phone}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {BUSINESS.phone}
          </a>
          <span className="text-[#d1d1d1]">{BUSINESS.hours}</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between my-auto">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center justify-center"
            aria-label="Bedrock Commercial Cleaning - Home"
          >
            <Image
              src="/images/bedrock-commercial-cleaning-logo.png"
              alt="Bedrock Commercial Cleaning Logo"
              width={350}
              height={200}
              className="w-[350px] h-auto"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              className="px-3 py-2 text-sm font-semibold text-[#2a2a2a] hover:text-[#e07a30] transition-colors rounded-md hover:bg-[#f4f4f4]"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onBlur={(e) => handleDropdownBlur(e, setServicesOpen)}
            >
              <button
                className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-[#2a2a2a] hover:text-[#e07a30] transition-colors rounded-md hover:bg-[#f4f4f4]"
                aria-haspopup="menu"
                aria-expanded={servicesOpen}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onFocus={() => setServicesOpen(true)}
                onKeyDown={(e) => handleDropdownKeyDown(e, setServicesOpen, servicesOpen)}
              >
                Services
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <div
                className={cn(
                  "absolute top-full left-0 mt-1 w-64 bg-white rounded-md shadow-lg border border-[#d1d1d1] py-1 transition-all duration-150",
                  servicesOpen ? "opacity-100 visible" : "opacity-0 invisible",
                )}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                role="menu"
              >
                <Link
                  href="/services"
                  className="block px-4 py-2 text-sm font-semibold text-[#e07a30] hover:bg-[#f4f4f4]"
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                >
                  All Services
                </Link>
                <div className="border-t border-[#d1d1d1] my-1" />
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={service.href}
                    className="block px-4 py-2 text-sm text-[#2a2a2a] hover:bg-[#f4f4f4] hover:text-[#e07a30]"
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Locations Dropdown */}
            <div
              className="relative"
              onBlur={(e) => handleDropdownBlur(e, setLocationsOpen)}
            >
              <button
                className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-[#2a2a2a] hover:text-[#e07a30] transition-colors rounded-md hover:bg-[#f4f4f4]"
                aria-haspopup="menu"
                aria-expanded={locationsOpen}
                onMouseEnter={() => setLocationsOpen(true)}
                onMouseLeave={() => setLocationsOpen(false)}
                onFocus={() => setLocationsOpen(true)}
                onKeyDown={(e) => handleDropdownKeyDown(e, setLocationsOpen, locationsOpen)}
              >
                Locations
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <div
                className={cn(
                  "absolute top-full left-0 mt-1 w-52 bg-white rounded-md shadow-lg border border-[#d1d1d1] py-1 transition-all duration-150",
                  locationsOpen ? "opacity-100 visible" : "opacity-0 invisible",
                )}
                onMouseEnter={() => setLocationsOpen(true)}
                onMouseLeave={() => setLocationsOpen(false)}
                role="menu"
              >
                {LOCATIONS.map((location) => (
                  <Link
                    key={location.slug}
                    href={location.href}
                    className="block px-4 py-2 text-sm text-[#2a2a2a] hover:bg-[#f4f4f4] hover:text-[#e07a30]"
                    role="menuitem"
                    onClick={() => setLocationsOpen(false)}
                  >
                    {location.city}, {location.state}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/about"
              className="px-3 py-2 text-sm font-semibold text-[#2a2a2a] hover:text-[#e07a30] transition-colors rounded-md hover:bg-[#f4f4f4]"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="ml-2 inline-flex items-center justify-center px-4 py-2 text-sm font-bold bg-[#e07a30] text-white rounded-md hover:bg-[#c96820] transition-colors min-h-[44px]"
            >
              Get a Quote
            </Link>
          </nav>

          {/* Mobile menu button */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className="md:hidden p-2 rounded-md text-[#2a2a2a] hover:bg-[#f4f4f4] min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Open navigation menu"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white p-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-[#d1d1d1]">
                  <Link
                    href="/"
                    className="flex flex-col leading-none"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="font-[family-name:var(--font-barlow-condensed)] text-xl font-extrabold tracking-tight text-[#2a2a2a] uppercase">
                      BEDROCK
                    </span>
                    <span className="font-[family-name:var(--font-barlow-condensed)] text-xs font-semibold tracking-widest text-[#e07a30] uppercase">
                      Commercial Cleaning
                    </span>
                  </Link>
                </div>

                <nav
                  className="flex-1 overflow-y-auto p-4 space-y-1"
                  aria-label="Mobile navigation"
                >
                  <Link
                    href="/"
                    className="block px-3 py-3 text-base font-semibold text-[#2a2a2a] hover:text-[#e07a30] hover:bg-[#f4f4f4] rounded-md"
                    onClick={() => setMobileOpen(false)}
                  >
                    Home
                  </Link>

                  <div>
                    <p className="px-3 py-2 text-xs font-bold tracking-widest text-[#6b6b6b] uppercase mt-2">
                      Services
                    </p>
                    <Link
                      href="/services"
                      className="block px-3 py-2.5 text-sm font-semibold text-[#e07a30] hover:bg-[#f4f4f4] rounded-md"
                      onClick={() => setMobileOpen(false)}
                    >
                      All Services
                    </Link>
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={service.href}
                        className="block px-3 py-2.5 text-sm text-[#2a2a2a] hover:bg-[#f4f4f4] hover:text-[#e07a30] rounded-md"
                        onClick={() => setMobileOpen(false)}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>

                  <div>
                    <p className="px-3 py-2 text-xs font-bold tracking-widest text-[#6b6b6b] uppercase mt-2">
                      Locations
                    </p>
                    {LOCATIONS.map((location) => (
                      <Link
                        key={location.slug}
                        href={location.href}
                        className="block px-3 py-2.5 text-sm text-[#2a2a2a] hover:bg-[#f4f4f4] hover:text-[#e07a30] rounded-md"
                        onClick={() => setMobileOpen(false)}
                      >
                        {location.city}, {location.state}
                      </Link>
                    ))}
                  </div>

                  <Link
                    href="/about"
                    className="block px-3 py-3 text-base font-semibold text-[#2a2a2a] hover:text-[#e07a30] hover:bg-[#f4f4f4] rounded-md mt-1"
                    onClick={() => setMobileOpen(false)}
                  >
                    About
                  </Link>
                </nav>

                <div className="p-4 border-t border-[#d1d1d1] space-y-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 text-base font-bold bg-[#2a2a2a] text-white rounded-md hover:bg-black transition-colors min-h-[44px]"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {BUSINESS.phone}
                  </a>
                  <Link
                    href="/contact"
                    className="flex items-center justify-center w-full px-4 py-3 text-base font-bold bg-[#e07a30] text-white rounded-md hover:bg-[#c96820] transition-colors min-h-[44px]"
                    onClick={() => setMobileOpen(false)}
                  >
                    Get a Free Quote
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
