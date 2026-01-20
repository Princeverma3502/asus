import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-orange-50 border-t border-orange-100 mt-auto">
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-orange-800">Radha Rani Seva Sansthan</h3>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
              Dedicated to serving humanity through Gau Seva, spiritual education, and support for the underprivileged.
            </p>
            <div className="flex gap-4 pt-2">
              <Link href="#" className="text-orange-600 hover:text-orange-800"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="text-orange-600 hover:text-orange-800"><Instagram className="h-5 w-5" /></Link>
              <Link href="#" className="text-orange-600 hover:text-orange-800"><Twitter className="h-5 w-5" /></Link>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/about" className="hover:text-orange-600">About Us</Link></li>
              <li><Link href="/events" className="hover:text-orange-600">Upcoming Events</Link></li>
              <li><Link href="/donate" className="hover:text-orange-600">Donate</Link></li>
              <li><Link href="/contact" className="hover:text-orange-600">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Contact Us</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0" />
                <span>Vrindavan, Mathura,<br />Uttar Pradesh, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                <span>seva@radharani.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-orange-200 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Shri Radha Rani Seva Sansthan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}