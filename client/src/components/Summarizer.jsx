import React, { useState } from 'react';
import axios from 'axios';
import { Loader2, Copy, Check, FileText, CheckCircle, Quote, Sparkles } from 'lucide-react';

export default function Summarizer() {
  const [text, setText] = useState('');
  const [length, setLength] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSummarize = async () => {
    if (!text.trim()) {
      setError("Please enter text to summarize.");
      return;
    }
    
    setError(null);
    setLoading(true);
    setResult(null);
    
    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiBaseUrl}/api/summarize`, {
        text,
        length
      });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Failed to generate summary. Please check the backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    const textToCopy = `Summary:\n${result.summary}\n\nKey Points:\n${result.key_points.map(p => '- ' + p).join('\n')}\n\nTone: ${result.tone}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl flex flex-col md:flex-row gap-6">
      
      {/* Input Column */}
      <div className="flex-1 flex flex-col h-[550px] subtle-panel rounded-xl overflow-hidden">
        
        <div className="px-5 py-4 border-b border-white/5 bg-[#18181b]/50 flex justify-between items-center">
          <h2 className="text-sm font-medium text-zinc-200 flex items-center gap-2">
            <FileText className="w-4 h-4 text-zinc-400" />
            Input Source
          </h2>
          <div className="flex bg-black/40 rounded border border-white/5 p-0.5 shadow-inner">
            {['short', 'medium', 'long'].map((opt) => (
              <button
                key={opt}
                onClick={() => setLength(opt)}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                  length === opt 
                    ? 'bg-zinc-800 text-white shadow-sm ring-1 ring-white/10' 
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                }`}
              >
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <textarea
          className="flex-grow w-full bg-transparent p-5 text-sm text-zinc-300 placeholder-zinc-600 focus:outline-none resize-none"
          placeholder="Paste article, document, or raw text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        
        <div className="p-4 border-t border-white/5 bg-[#18181b]/50">
          {error && (
            <div className="mb-3 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-md">
              {error}
            </div>
          )}
          <button
            onClick={handleSummarize}
            disabled={loading || !text.trim()}
            className="w-full bg-white text-black hover:bg-zinc-200 font-medium py-2.5 px-4 rounded-md transition-colors active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-4 h-4" />
                Processing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Summarize Content
              </>
            )}
          </button>
        </div>
      </div>

      {/* Output Column */}
      <div className="flex-1 flex flex-col h-[550px] subtle-panel rounded-xl overflow-hidden relative group">
        
        <div className="px-5 py-4 border-b border-white/5 bg-[#18181b]/50 flex justify-between items-center z-10">
          <h2 className="text-sm font-medium text-zinc-200 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-zinc-400" />
            Result
          </h2>
          {result && (
            <button
              onClick={handleCopy}
              className="text-zinc-400 hover:text-white p-1 rounded-md transition-colors border border-transparent hover:border-white/10 hover:bg-white/5"
              title="Copy output"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          )}
        </div>

        <div className="flex-grow overflow-y-auto p-5 custom-scrollbar bg-transparent">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600 gap-3">
              <FileText className="w-8 h-8 opacity-20" />
              <p className="text-sm">Processed output will be displayed here.</p>
            </div>
          )}
          
          {loading && (
            <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-4">
              <Loader2 className="w-6 h-6 animate-spin" />
              <p className="text-sm">Analyzing context and extracting insights</p>
            </div>
          )}

          {result && (
             <div className="space-y-6">
               <section>
                 <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                   Summary
                 </h3>
                 <p className="text-zinc-200 text-sm leading-relaxed whitespace-pre-wrap">
                   {result.summary}
                 </p>
               </section>

               <section>
                 <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                   Key Points
                 </h3>
                 <ul className="space-y-2">
                   {result.key_points && result.key_points.map((point, idx) => (
                     <li key={idx} className="flex items-start text-sm text-zinc-300">
                       <span className="mr-3 text-zinc-500 mt-0.5">•</span>
                       <span className="leading-relaxed">{point}</span>
                     </li>
                   ))}
                 </ul>
               </section>

               <section>
                 <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                   <Quote className="w-3 h-3" />
                   Detected Tone
                 </h3>
                 <span className="inline-flex px-2.5 py-1 bg-white/5 border border-white/10 rounded text-xs font-medium text-zinc-300 capitalize shadow-sm">
                   {result.tone}
                 </span>
               </section>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
