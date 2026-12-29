import Image from "next/image";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { PAGE } from "@/content/copy";
import logo from "../../public/images/logo.png";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <a href="#top" className="header-logo">
          <Image src={logo} alt="Amast Health" sizes="150px" priority />
        </a>
        <nav className="header-nav" aria-label="On this page">
          {PAGE.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <CallButton className="btn-sm" />
          <QualifyButton className="btn-sm header-qualify" />
        </div>
      </div>
    </header>
  );
}
