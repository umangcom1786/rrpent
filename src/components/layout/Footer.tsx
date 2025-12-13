import { Link } from "react-router-dom";
import { FileText, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container-narrow py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold text-navy">
                <FileText className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight">RRP Enterprises</span>
                <span className="text-[10px] text-silver leading-tight">Documentation Services</span>
              </div>
            </Link>
            <p className="text-sm text-silver/80 leading-relaxed">
              Fast • Reliable • Professional Documentation Services for all your government registration needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-gold">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "Services", "About", "Reviews", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-sm text-silver/80 hover:text-gold transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-gold">Our Services</h3>
            <ul className="space-y-2">
              {[
                "Gumasta License",
                "Udyam/MSME Registration",
                "Rent Agreement",
                "Food License (FSSAI)",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    className="text-sm text-silver/80 hover:text-gold transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-gold">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-gold flex-shrink-0" />
                <span className="text-sm text-silver/80">
                  Shree Dhara Dham Society, B12, 90 Feet Rd, Saki Naka, Mumbai – 400072
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold flex-shrink-0" />
                <a href="tel:+917607931887" className="text-sm text-silver/80 hover:text-gold transition-colors">
                  +91 76079 31887
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold flex-shrink-0" />
                <a href="mailto:rrpenterprises18@gmail.com" className="text-sm text-silver/80 hover:text-gold transition-colors">
                  rrpenterprises18@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="mt-12 pt-8 border-t border-silver/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-silver/60">
            © {new Date().getFullYear()} RRP Enterprises. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { icon: Facebook, href: "#" },
              { icon: Instagram, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Linkedin, href: "#" },
            ].map(({ icon: Icon, href }, index) => (
              <a
                key={index}
                href={href}
                className="h-9 w-9 flex items-center justify-center rounded-full bg-silver/10 text-silver hover:bg-gold hover:text-navy transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="text-xs text-silver/40">
            Powered by <a href="https://lovable.dev" className="hover:text-gold transition-colors" target="_blank" rel="noopener noreferrer">Lovable.dev</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
