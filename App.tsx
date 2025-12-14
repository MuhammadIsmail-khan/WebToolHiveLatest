import React from 'react';
import { HashRouter as Router, Routes, Route, Link, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ToolsGrid from './components/ToolsGrid';
import Footer from './components/Footer';
import ImageResizer from './components/ImageResizer';
import ImageCropper from './components/ImageCropper';
import ImageConverter from './components/ImageConverter';
import VideoDownloader from './components/VideoDownloader';
import PdfCompressor from './components/PdfCompressor';
import PdfConverter from './components/PdfConverter';
import DocumentConverter from './components/DocumentConverter';
import ColorIntelligence from './components/ColorIntelligence';
import IconGenerator from './components/IconGenerator';
import BMICalculator from './components/calculators/BMICalculator';
import AgeCalculator from './components/calculators/AgeCalculator';
import LoanCalculator from './components/calculators/LoanCalculator';
import PercentageCalculator from './components/calculators/PercentageCalculator';
import { Briefcase, Globe, Cpu, Truck, Star } from 'lucide-react';

// A simple placeholder for specific tool routes
const ToolPlaceholder = ({ title }: { title: string }) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 animate-fade-in">
    <h1 className="text-3xl font-bold text-[#0F172A] dark:text-white mb-4">{title}</h1>
    <p className="text-[#475569] dark:text-gray-400">This tool interface is under construction.</p>
    <Link to="/" className="mt-8 text-[#059669] hover:underline">← Back to Home</Link>
  </div>
);

const CompanyLogo = ({ icon: Icon, name }: { icon: any, name: string }) => (
  <div className="flex items-center gap-3 px-8 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 dark:brightness-150 dark:hover:brightness-100">
    <Icon className="w-8 h-8 text-[#059669]" />
    <span className="text-2xl font-bold text-slate-600 dark:text-gray-300">{name}</span>
  </div>
);

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
}

const TestimonialCard = ({ quote, author, role, image }: Testimonial) => (
  <div className="bg-white dark:bg-[#0A0A0A] p-6 rounded-2xl border border-[#E5E7EB] dark:border-emerald-900 shadow-sm mb-6 break-inside-avoid">
    <div className="flex gap-1 mb-4">
      {[1, 2, 3, 4, 5].map((_, i) => (
        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
      ))}
    </div>
    <p className="text-base text-[#475569] dark:text-gray-300 mb-6 leading-relaxed">
      "{quote}"
    </p>
    <div className="flex items-center gap-3">
      <img src={image} alt={author} className="w-10 h-10 rounded-full object-cover border-2 border-[#ECFDF5] dark:border-emerald-900" />
      <div>
        <h4 className="font-bold text-[#0F172A] dark:text-white text-sm">{author}</h4>
        <p className="text-xs text-[#64748B] dark:text-gray-500">{role}</p>
      </div>
    </div>
  </div>
);

const TestimonialColumn = ({ 
  testimonials, 
  className = "", 
  reverse = false 
}: { 
  testimonials: Testimonial[], 
  className?: string,
  reverse?: boolean 
}) => {
  return (
    <div className={`space-y-6 ${className}`}>
      <div className={`${reverse ? 'animate-scroll-y-reverse' : 'animate-scroll-y'}`}>
        {testimonials.map((t, i) => <TestimonialCard key={`orig-${i}`} {...t} />)}
        {/* Duplicate for infinite loop */}
        {testimonials.map((t, i) => <TestimonialCard key={`dup-${i}`} {...t} />)}
      </div>
    </div>
  );
};

// Layout Component to persist Navbar and Footer
const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020202] flex flex-col font-sans transition-colors duration-300">
      <Navbar />
      <main className="flex-grow flex flex-col w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const Home: React.FC = () => {
  const companies = [
    { icon: Briefcase, name: 'ACME Corp' },
    { icon: Globe, name: 'GlobalBank' },
    { icon: Cpu, name: 'TechSpace' },
    { icon: Truck, name: 'LogiFlow' },
    { icon: Briefcase, name: 'Stark Ind' },
    { icon: Globe, name: 'Wayne Ent' },
  ];

  const testimonialsData: Testimonial[] = [
    {
      quote: "WebToolHive has completely transformed our document workflow. The PDF tools are incredibly fast and accurate.",
      author: "Sarah Johnson",
      role: "Operations Manager",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "The AI features are a game-changer. Being able to chat with my PDFs saves me hours of reading every week.",
      author: "Michael Chen",
      role: "Research Analyst",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "Best free toolset on the web. The image converters preserve quality perfectly, which is crucial for our design team.",
      author: "Emily Davis",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "I use the color intelligence tool daily for web design projects. It's faster than any plugin I've used.",
      author: "David Wilson",
      role: "Frontend Dev",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "Video downloader works flawlessly. No popups, no spam, just pure utility. Highly recommended.",
      author: "Lisa Park",
      role: "Content Creator",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "The calculators are a hidden gem. I use the loan calculator for quick client estimations on the go.",
      author: "Robert Taylor",
      role: "Financial Advisor",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "Cleanest UI I've seen for these types of tools. Dark mode is easy on the eyes during late night work.",
      author: "Jessica Lee",
      role: "UI/UX Designer",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "Finally, a PDF to Word converter that doesn't mess up my formatting. Kudos to the team!",
      author: "Mark Thompson",
      role: "Legal Aide",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "The privacy aspect is what sold me. Processing files locally in the browser is a huge plus.",
      author: "Amanda White",
      role: "Security Officer",
      image: "https://images.unsplash.com/photo-1554151228-14d9def656ec?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  // Distribute testimonials into 3 columns
  const col1 = testimonialsData.slice(0, 3);
  const col2 = testimonialsData.slice(3, 6);
  const col3 = testimonialsData.slice(6, 9);

  return (
    <>
      <Hero />
      
      {/* Trusted By Slider Section */}
      <section className="bg-white dark:bg-[#020202] border-b dark:border-emerald-900/20 py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
            <h2 className="text-xl font-bold text-[#64748B] dark:text-gray-400 uppercase tracking-widest">Trusted by innovative teams</h2>
        </div>
        <div className="relative w-full overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white dark:from-[#020202] to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white dark:from-[#020202] to-transparent z-10"></div>
            
            <div className="flex animate-scroll w-max">
              {/* Original Set */}
              {companies.map((c, i) => <CompanyLogo key={i} icon={c.icon} name={c.name} />)}
              {/* Duplicate for loop */}
              {companies.map((c, i) => <CompanyLogo key={`dup-${i}`} icon={c.icon} name={c.name} />)}
              {/* Triplicate for safety on large screens */}
              {companies.map((c, i) => <CompanyLogo key={`tri-${i}`} icon={c.icon} name={c.name} />)}
            </div>
        </div>
      </section>

      <section id="tools" className="bg-[#F8FAFC] dark:bg-[#020202]">
          <ToolsGrid />
      </section>
      
      {/* Testimonials Section (Vertical Slider) */}
      <section className="bg-[#F8FAFC] dark:bg-[#020202] py-24 border-t dark:border-emerald-900/20 relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 relative z-20">
          <div className="text-center mb-16">
            <span className="text-[#059669] font-bold tracking-wider uppercase text-sm mb-2 block">Community Love</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] dark:text-white mb-6">Loved by thousands of users</h2>
            <p className="text-[#475569] dark:text-neutral-400 max-w-2xl mx-auto text-xl">
              See what our community has to say about their experience with WebToolHive.
            </p>
          </div>

          {/* Testimonials Slider Container */}
          <div className="relative h-[600px] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Gradient Masks for "Hiding/Fading" effect */}
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F8FAFC] dark:from-[#020202] to-transparent z-10 pointer-events-none"></div>
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F8FAFC] dark:from-[#020202] to-transparent z-10 pointer-events-none"></div>

              {/* Columns */}
              <TestimonialColumn testimonials={col1} />
              {/* Middle column scrolls down (Falling effect) */}
              <TestimonialColumn testimonials={col2} className="hidden md:block" reverse={true} /> 
              <TestimonialColumn testimonials={col3} className="hidden lg:block" />
          </div>
        </div>
      </section>
    </>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="pdf-compress" element={<PdfCompressor />} />
          <Route path="pdf-chat" element={<ToolPlaceholder title="Chat with PDF (AI)" />} />
          <Route path="pdf-convert" element={<PdfConverter />} />
          <Route path="document-convert" element={<DocumentConverter />} />
          <Route path="image-resize" element={<ImageResizer />} />
          <Route path="image-crop" element={<ImageCropper />} />
          <Route path="image-convert" element={<ImageConverter />} />
          <Route path="color-tools" element={<ColorIntelligence />} />
          <Route path="icon-generator" element={<IconGenerator />} />
          <Route path="video-downloader" element={<VideoDownloader />} />
          <Route path="word-counter" element={<ToolPlaceholder title="Word Counter" />} />
          <Route path="summarizer" element={<ToolPlaceholder title="Text Summarizer (AI)" />} />
          
          {/* Calculators */}
          <Route path="bmi-calculator" element={<BMICalculator />} />
          <Route path="age-calculator" element={<AgeCalculator />} />
          <Route path="loan-calculator" element={<LoanCalculator />} />
          <Route path="percentage-calculator" element={<PercentageCalculator />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;