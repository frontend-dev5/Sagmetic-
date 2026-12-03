import React, { useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "AI Solutions", href: "#ai-solutions" },
  { label: "Case Study", href: "#case-study" },
  { label: "Careers", href: "/careers" },
];

function Header({ onContactClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  };

  const mobileMenuRef = useRef(null);
  const menuTimeline = useRef(null);

  useLayoutEffect(() => {
    const menu = mobileMenuRef.current;
    if (!menu) return;

    gsap.set(menu, {
      height: 0,
      opacity: 0,
      y: -12,
      overflow: "hidden",
      display: "none",
    });

    menuTimeline.current = gsap.timeline({ paused: true });

    menuTimeline.current.set(menu, { display: "block" }).to(menu, {
      height: "auto",
      opacity: 1,
      y: 0,
      duration: 0.45,
      ease: "power3.out",
    });

    return () => menuTimeline.current?.kill();
  }, []);

  useLayoutEffect(() => {
    if (!menuTimeline.current) return;

    if (mobileMenuOpen) {
      menuTimeline.current.play();
    } else {
      menuTimeline.current.reverse();
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="fixed right-0 left-0 z-90 top-5">
        <div className="container">
          <nav className="relative flex items-center justify-between rounded-full border border-white/[0.09] bg-[#0d0707]/90 px-5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-2.5"
              onClick={closeMobileMenu}
            >
              <img
                className="max-md:max-w-48 max-lg:w-auto w-50 max-sm:w-[150px]"
                src="/images/logo.png"
                alt="logo"
              />
            </a>

            {/* Desktop Navigation */}
            <ul className="max-xl:hidden flex items-center gap-7 text-[15px] font-medium text-zinc-400">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="relative">
                  {item.hasDropdown ? (
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className="inline-flex items-center gap-1 hover:text-white transition cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px]">⌄</span>
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className={`transition ${
                        item.active ? "text-white" : "hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  )}

                  {item.hasDropdown && servicesOpen && (
                    <div className="absolute left-0 top-8 w-52 rounded-xl border border-white/10 bg-zinc-950 p-2 text-xs text-zinc-300 shadow-xl">
                      <a
                        href="/services"
                        className="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-white"
                      >
                        AI &amp; Automation
                      </a>
                      <a
                        href="#services"
                        className="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-white"
                      >
                        Creative &amp; Brand
                      </a>
                      <a
                        href="#services"
                        className="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-white"
                      >
                        Web &amp; Product Engineering
                      </a>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Desktop Contact Button */}
            <button
              type="button"
              onClick={onContactClick}
              className="max-xl:hidden flex rounded-full bg-[#DE2D26] hover:bg-[#c6241e] px-5 py-2 text-[12px] font-medium text-white transition cursor-pointer"
            >
              Contact Us
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="max-xl:flex hidden  h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Mobile Navigation */}
            {/* Mobile Navigation */}
            <div
              ref={mobileMenuRef}
              className="absolute left-0 right-0 top-[calc(100%+12px)] xl:hidden rounded-2xl border border-white/10 bg-[#0d0707] p-5 shadow-2xl"
              style={{ display: "none" }}
            >
              <ul className="flex flex-col gap-1 text-sm font-medium text-zinc-300">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    {item.hasDropdown ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((prev) => !prev)}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-3 hover:bg-white/5 hover:text-white"
                        >
                          {item.label}
                          <span>{servicesOpen ? "−" : "+"}</span>
                        </button>

                        {servicesOpen && (
                          <div className="ml-3 flex flex-col border-l border-white/10 pl-3 text-zinc-400">
                            <a
                              href="/services"
                              onClick={closeMobileMenu}
                              className="rounded-lg px-3 py-2 hover:text-white"
                            >
                              AI &amp; Automation
                            </a>
                            <a
                              href="#services"
                              onClick={closeMobileMenu}
                              className="rounded-lg px-3 py-2 hover:text-white"
                            >
                              Creative &amp; Brand
                            </a>
                            <a
                              href="#services"
                              onClick={closeMobileMenu}
                              className="rounded-lg px-3 py-2 hover:text-white"
                            >
                              Web &amp; Product Engineering
                            </a>
                          </div>
                        )}
                      </>
                    ) : (
                      <a
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={`block rounded-lg px-3 py-3 transition hover:bg-white/5 hover:text-white ${
                          item.active ? "text-white" : ""
                        }`}
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  onContactClick?.();
                }}
                className="mt-4 w-full rounded-full bg-[#DE2D26] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#c6241e]"
              >
                Contact Us
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
