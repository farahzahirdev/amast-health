import { PAGE } from "@/content/copy";
import { SITE_URL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="crisis">
          In crisis or thinking about suicide? Call or text <a href="tel:988">988</a>. In an emergency, call{" "}
          <a href="tel:911">911</a>.
        </p>
        <p>{PAGE.safety}</p>
        <p className="footer-links">
          <span>© {new Date().getFullYear()} Amast Health</span>
          <a href={`${SITE_URL}/privacy-policy`}>Privacy Policy</a>
          <a href={`${SITE_URL}/terms-of-service`}>Terms of Service</a>
        </p>
      </div>
    </footer>
  );
}
