import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  PenTool, 
  Wand2, 
  Download, 
  Copy, 
  Check, 
  RefreshCw, 
  Palette,
  Code
} from 'lucide-react';
import { geminiService } from '../services/geminiService';

const IconGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Flat');
  const [color, setColor] = useState('#059669');
  const [isGenerating, setIsGenerating] = useState(false);
  const [svgCode, setSvgCode] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  const styles = ['Flat', 'Outline', 'Solid', 'Minimalist', 'Gradient', 'Pixel Art', 'Hand Drawn', '3D'];

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setSvgCode(null);
    
    try {
      const svg = await geminiService.generateIcon(prompt, style, color);
      setSvgCode(svg);
    } catch (error) {
      console.error(error);
      alert('Failed to generate icon. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCode = () => {
    if (svgCode) {
      navigator.clipboard.writeText(svgCode);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleDownload = () => {
    if (svgCode) {
      const blob = new Blob([svgCode], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-icon-${style.toLowerCase()}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020202] py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <Link to="/" className="inline-flex items-center text-[#475569] dark:text-gray-400 hover:text-[#059669] transition-colors mb-4 font-medium">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-[#0F172A] dark:text-white flex items-center gap-3">
            <PenTool className="w-10 h-10 text-[#059669]" />
            AI Icon Generator
          </h1>
          <p className="text-xl text-[#475569] dark:text-gray-400 mt-3 max-w-2xl">
            Describe any icon you need, and our AI will generate a scalable SVG vector instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Controls */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-[#0A0A0A] p-6 rounded-2xl border border-[#E5E7EB] dark:border-emerald-900 shadow-sm">
              <h3 className="font-bold text-[#0F172A] dark:text-white mb-6 flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-[#059669]" /> Generator Settings
              </h3>

              <div className="space-y-5">
                {/* Prompt */}
                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
                    What do you want to create?
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A cute rocket ship taking off"
                    className="w-full h-32 p-4 rounded-xl border border-[#E2E8F0] dark:border-emerald-900 bg-gray-50 dark:bg-[#111] text-[#0F172A] dark:text-white focus:ring-2 focus:ring-[#059669] outline-none resize-none"
                  />
                </div>

                {/* Style */}
                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
                    Icon Style
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {styles.map((s) => (
                      <button
                        key={s}
                        onClick={() => setStyle(s)}
                        className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all ${
                          style === s
                            ? 'bg-[#059669] text-white border-[#059669]'
                            : 'bg-white dark:bg-[#111] text-gray-600 dark:text-gray-400 border-gray-200 dark:border-emerald-900 hover:border-[#059669]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] dark:text-white mb-2">
                    Primary Color
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-12 h-12 rounded-xl cursor-pointer border-0 p-0 bg-transparent"
                    />
                    <span className="font-mono text-sm text-gray-500 dark:text-gray-400 uppercase">{color}</span>
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt}
                  className="w-full bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] py-4 rounded-xl font-bold text-lg hover:bg-black dark:hover:bg-gray-200 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" /> Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5" /> Generate Icon
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="lg:col-span-2">
            <div className="h-full flex flex-col">
              <div className="bg-[#E2E8F0] dark:bg-[#0A0A0A] rounded-3xl border border-[#CBD5E1] dark:border-emerald-900 p-8 flex-grow flex items-center justify-center relative overflow-hidden min-h-[500px]">
                <div 
                  className="absolute inset-0 pointer-events-none opacity-10" 
                  style={{ 
                    backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)', 
                    backgroundSize: '24px 24px' 
                  }}
                ></div>

                {svgCode ? (
                  <div 
                    className="w-64 h-64 md:w-96 md:h-96 relative z-10 drop-shadow-2xl transition-all hover:scale-105"
                    dangerouslySetInnerHTML={{ __html: svgCode }}
                  />
                ) : (
                  <div className="text-center opacity-40">
                    <PenTool className="w-24 h-24 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
                    <p className="text-lg font-medium text-gray-500 dark:text-gray-400">
                      Your generated icon will appear here
                    </p>
                  </div>
                )}
              </div>

              {/* Actions & Code */}
              {svgCode && (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
                  <div className="bg-white dark:bg-[#0A0A0A] p-5 rounded-2xl border border-gray-200 dark:border-emerald-900 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-bold text-sm text-gray-500 dark:text-gray-400 uppercase flex items-center gap-2">
                        <Code className="w-4 h-4" /> SVG Code
                      </h4>
                      <button 
                        onClick={handleCopyCode}
                        className="text-[#059669] hover:bg-[#ECFDF5] dark:hover:bg-emerald-900/20 px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                      >
                        {copySuccess ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {copySuccess ? 'Copied' : 'Copy Code'}
                      </button>
                    </div>
                    <div className="bg-gray-50 dark:bg-[#111] p-3 rounded-xl h-32 overflow-y-auto font-mono text-xs text-gray-600 dark:text-gray-300 break-all border border-gray-100 dark:border-emerald-900/30">
                      {svgCode}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={handleDownload}
                      className="flex-1 bg-[#059669] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#047857] transition-all shadow-lg flex items-center justify-center gap-3"
                    >
                      <Download className="w-5 h-5" /> Download SVG
                    </button>
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30 text-sm text-blue-800 dark:text-blue-300">
                      <strong>Tip:</strong> SVGs are infinitely scalable. You can open the downloaded file in Figma, Illustrator, or any code editor.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IconGenerator;