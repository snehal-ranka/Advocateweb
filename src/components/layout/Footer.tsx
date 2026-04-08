import { Link } from 'react-router-dom'
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg">Rajesh Kumar</h3>
                <p className="text-primary-400 text-sm">Advocate, Nagpur</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Premium legal services providing expert guidance for criminal, civil, family, corporate, and property law matters.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/practice-areas" className="text-slate-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Criminal Law
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" className="text-slate-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Civil Law
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" className="text-slate-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Family Law
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" className="text-slate-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Corporate Law
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-400">Phone</p>
                  <a href="tel:+917350000000" className="text-white hover:text-primary-400 transition-colors duration-300">
                    +91 7350 000000
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <a href="mailto:rajesh@advocate.in" className="text-white hover:text-primary-400 transition-colors duration-300 truncate">
                    rajesh@advocate.in
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-400">Address</p>
                  <p className="text-white text-sm">Nagpur, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors duration-300">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors duration-300">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors duration-300">
              <Linkedin size={20} />
            </a>
            <a href="mailto:rajesh@advocate.in" className="text-slate-400 hover:text-primary-400 transition-colors duration-300">
              <Mail size={20} />
            </a>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-slate-800 pt-8">
            <p className="text-center text-slate-400 text-sm">
              © {currentYear} Advocate Rajesh Kumar. All rights reserved.
            </p>
            <div className="flex justify-center gap-6 mt-4 text-sm">
              <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors duration-300">
                Disclaimer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
