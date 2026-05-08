import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Explore: [
    { label: "Find Restaurants", href: "/restaurants" },
    { label: "Featured Places", href: "/restaurants?featured=true" },
    { label: "Cuisine Guide", href: "/restaurants?view=cuisine" },
    { label: "City Guide", href: "/restaurants?view=city" },
  ],
  Company: [
    { label: "About Us", href: "/#about" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "For Restaurant Owners", href: "/dashboard" },
    { label: "Press", href: "/press" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  { 
    name: "Instagram", 
    href: "#", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
    ) 
  },
  { 
    name: "Facebook", 
    href: "#", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
    ) 
  },
  { 
    name: "X", 
    href: "#", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24h-2.195Z"/></svg>
    ) 
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#00594E] text-gray-300 mt-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/leaves.png')]" />
      
      <div className="container relative z-10 py-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3 group w-fit cursor-pointer">
              <div className="relative h-10 w-10 bg-[#FFF6E4] rounded-full flex items-center justify-center p-2 shadow-lg transition-transform group-hover:scale-110">
                <img 
                  src="/logo.png?v=2" 
                  alt="Xurah Logo" 
                  className="w-full h-full object-contain"
                  style={{ imageRendering: '-webkit-optimize-contrast' }}
                />
              </div>
              <span className="text-2xl font-black tracking-tight text-[#FFF6E4] drop-shadow-sm">
                Xurah
              </span>
            </Link>
            <p className="text-base leading-relaxed max-w-sm text-[#FFF6E4]/70 font-medium">
              Experience the future of dining with Xurah. Discover and reserve tables at the world&apos;s finest restaurants with ease.
              Seamless bookings, real-time availability, unforgettable experiences.
            </p>
            <div className="space-y-3 text-sm font-medium">
              <div className="flex items-center gap-3 text-[#FFF6E4]/60 hover:text-[#FFF6E4] transition-colors cursor-pointer">
                <Mail size={16} />
                <span>hello@xurah.app</span>
              </div>
              <div className="flex items-center gap-3 text-[#FFF6E4]/60 hover:text-[#FFF6E4] transition-colors cursor-pointer">
                <Phone size={16} />
                <span>+1 (800) 825-3569</span>
              </div>
              <div className="flex items-center gap-3 text-[#FFF6E4]/60 hover:text-[#FFF6E4] transition-colors cursor-pointer">
                <MapPin size={16} />
                <span>New York, NY 10001</span>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="h-11 w-11 flex items-center justify-center rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all text-[#FFF6E4]/60 hover:text-white hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] cursor-pointer"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-lg font-bold text-white mb-6 tracking-tight">{section}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2 text-base font-medium text-[#FFF6E4]/60 hover:text-white transition-all cursor-pointer"
                    >
                      <span className="h-[2px] w-0 bg-[hsl(var(--primary-light))] transition-all group-hover:w-3 group-hover:bg-white" />
                      <span className="transition-transform group-hover:translate-x-1">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-[#FFF6E4]/40 font-medium">
            © 2026 Xurah. All rights reserved. Built with ❤️ for food lovers by NExurah.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#FFF6E4]/40 font-medium">Platform Powered by</span>
            <a 
              href="https://nexurah.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-black text-[#FFF6E4]/60 tracking-tighter hover:text-white transition-colors cursor-pointer"
            >
              Nexurah
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
