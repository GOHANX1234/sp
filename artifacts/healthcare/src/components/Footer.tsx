import { Link } from "wouter";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2L12 22M2 12L22 12" strokeLinecap="round"/>
                  <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" opacity="0.3"/>
                </svg>
              </div>
              <div>
                <span className="font-serif text-lg font-semibold leading-none block">HealthCare Plus</span>
                <span className="text-xs text-primary-foreground/60 leading-none">Premium Healthcare</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Comprehensive healthcare for adults 40 and older. Our team of specialists is dedicated to your long-term wellbeing.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-primary-foreground/60 mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Services", href: "/services" },
                { label: "Our Doctors", href: "/doctors" },
                { label: "Health Articles", href: "/articles" },
                { label: "Personal Health Guide", href: "/health-guide" },
                { label: "Book Appointment", href: "/book-appointment" },
                { label: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-primary-foreground/60 mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              {["Annual Wellness Exams", "Cardiac Care", "Diabetes Management", "Orthopedic Care", "Mental Health", "Preventive Screenings"].map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-primary-foreground/60 mb-4">Contact Us</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-primary-foreground/50 shrink-0" />
                <span className="text-sm text-primary-foreground/70">425 Madison Avenue, Suite 1200<br />New York, NY 10017</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary-foreground/50 shrink-0" />
                <a href="tel:+18005551234" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">1-800-555-1234</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary-foreground/50 shrink-0" />
                <a href="mailto:care@healthcareplus.com" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">care@healthcareplus.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-primary-foreground/50 shrink-0" />
                <div className="text-sm text-primary-foreground/70">
                  <div>Mon–Fri: 7:00 AM – 7:00 PM</div>
                  <div>Sat: 8:00 AM – 4:00 PM</div>
                  <div>Sun: Closed</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            &copy; {new Date().getFullYear()} HealthCare Plus. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/50">
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">HIPAA Notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
