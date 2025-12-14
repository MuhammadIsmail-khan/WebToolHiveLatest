import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#022C22] text-[#CBD5E1] py-20 border-t border-emerald-900">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <img src="/logo.png" alt="WebToolHive" className="h-9 w-auto object-contain brightness-0 invert" />
              <span className="font-bold text-2xl text-white tracking-tight">WebToolHive</span>
            </div>
            <p className="text-base leading-relaxed text-emerald-100/60 font-medium">
              The modern platform for all your document, image, and text needs. Secure, fast, and enhanced with Artificial Intelligence.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8 tracking-wide">Product</h4>
            <ul className="space-y-4 text-base text-emerald-100/70">
              <li><a href="#" className="hover:text-[#34D399] transition-colors hover:translate-x-1 inline-block duration-200">PDF Tools</a></li>
              <li><a href="#" className="hover:text-[#34D399] transition-colors hover:translate-x-1 inline-block duration-200">Image Converter</a></li>
              <li><a href="#" className="hover:text-[#34D399] transition-colors hover:translate-x-1 inline-block duration-200">AI Assistant</a></li>
              <li><a href="#" className="hover:text-[#34D399] transition-colors hover:translate-x-1 inline-block duration-200">Calculators</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8 tracking-wide">Company</h4>
            <ul className="space-y-4 text-base text-emerald-100/70">
              <li><a href="#" className="hover:text-[#34D399] transition-colors hover:translate-x-1 inline-block duration-200">About Us</a></li>
              <li><a href="#" className="hover:text-[#34D399] transition-colors hover:translate-x-1 inline-block duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#34D399] transition-colors hover:translate-x-1 inline-block duration-200">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#34D399] transition-colors hover:translate-x-1 inline-block duration-200">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8 tracking-wide">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-emerald-900/40 p-3.5 rounded-2xl hover:bg-[#059669] transition-all text-white border border-emerald-800 hover:border-emerald-500 hover:-translate-y-1">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-emerald-900/40 p-3.5 rounded-2xl hover:bg-[#059669] transition-all text-white border border-emerald-800 hover:border-emerald-500 hover:-translate-y-1">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="bg-emerald-900/40 p-3.5 rounded-2xl hover:bg-[#059669] transition-all text-white border border-emerald-800 hover:border-emerald-500 hover:-translate-y-1">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-emerald-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-emerald-100/40 font-medium">
            © {new Date().getFullYear()} WebToolHive Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2.5 bg-emerald-950/50 px-4 py-2 rounded-full border border-emerald-900/50">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.5)]"></span>
            <span className="text-xs font-semibold text-emerald-300 tracking-wide uppercase">All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;