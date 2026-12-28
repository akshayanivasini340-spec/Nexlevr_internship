
const links = [
  {
    name: "Official Website",
    subtitle: "Explore Nexlevr",
    url: "https://www.nexlevr.app/",
    icon: "↗",
  },
  {
    name: "WhatsApp Channel",
    subtitle: "Stay connected with us",
    url: "#",
    icon: "◉",
  },
  {
    name: "Instagram",
    subtitle: "Follow our journey",
    url: "#",
    icon: "◎",
  },
  {
    name: "LinkedIn",
    subtitle: "Connect professionally",
    url: "https://www.linkedin.com/company/nexlevr/",
    icon: "in",
  },
  {
    name: "GitHub",
    subtitle: "Explore our projects",
    url: "#",
    icon: "⌘",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090909] text-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md text-center">

        {/* Logo */}
        <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10 shadow-[0_0_40px_rgba(239,68,68,0.12)]">
          <span className="text-5xl font-black">
            N<span className="text-red-500">.</span>
          </span>
        </div>

        {/* Brand Name */}
        <h1 className="text-4xl font-black tracking-[0.2em]">
          NEXLEVR<span className="text-red-500">.</span>
        </h1>

        <p className="mt-3 text-xs font-semibold tracking-[0.35em] text-red-500 uppercase">
          Build What&apos;s Next
        </p>

        <p className="mt-7 text-sm leading-7 text-gray-400">
          Explore our world of AI, innovation and intelligent
          business solutions. Connect with Nexlevr through
          our official platforms.
        </p>

        {/* Social Links */}
        <div className="mt-10 space-y-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target={link.url === "#" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#151515] px-5 py-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:bg-red-500/10"
            >
              <div>
                <h2 className="font-semibold tracking-wide group-hover:text-red-400">
                  {link.name}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {link.subtitle}
                </p>
              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-lg text-red-500 transition group-hover:border-red-500 group-hover:bg-red-500 group-hover:text-white">
                {link.icon}
              </span>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 border-t border-white/10 pt-7">
          <p className="text-xs tracking-[0.2em] text-gray-500">
            INNOVATION · TECHNOLOGY · FUTURE
          </p>
          <p className="mt-4 text-xs text-gray-600">
            © 2026 NEXLEVR. ALL RIGHTS RESERVED.
          </p>
        </div>

      </div>
    </main>
  );
}

