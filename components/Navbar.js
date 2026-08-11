"use client";

export default function Navbar() {
  const navItems = [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "Services",
      href: "#services",
    },
    {
      name: "About Me",
      href: "#about",
    },
    {
      name: "Skills",
      href: "#skills",
    },
    {
      name: "Work",
      href: "#portfolio",
    },
    {
      name: "Experience",
      href: "#experience",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-container">

        {/* Logo */}
        <a href="#home" className="logo">
          JAY
          <span>.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-links">
          {navItems.map((item) => (
            <a key={item.name} href={item.href}>
              {item.name}
            </a>
          ))}
        </nav>

        {/* Hire Button */}
        <a href="#contact" className="hire-btn navbar-hire">
          Hire Me
        </a>

      </div>
    </header>
  );
}
