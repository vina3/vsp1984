/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Youtube, Download, Loader2, AlertCircle, CheckCircle2, ExternalLink, Play, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface VideoInfo {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  author: string;
  formats: {
    quality: string;
    size: string;
    type: string;
  }[];
}

export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const extractVideoId = (url: string) => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  const handleExtract = async () => {
    if (!url) {
      setError('Please enter a YouTube URL');
      return;
    }

    const videoId = extractVideoId(url);
    if (!videoId) {
      setError('Invalid YouTube URL format');
      return;
    }

    setLoading(true);
    setError(null);
    setVideoInfo(null);

    // Simulate API call to fetch video info
    // In a real app, this would call a backend service
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock data based on the ID
      setVideoInfo({
        id: videoId,
        title: "Cyberpunk 2077 - Official Cinematic Trailer | 4K",
        thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        duration: "4:12",
        author: "CD PROJEKT RED",
        formats: [
          { quality: '1080p (HD)', size: '124 MB', type: 'MP4' },
          { quality: '720p', size: '68 MB', type: 'MP4' },
          { quality: '480p', size: '32 MB', type: 'MP4' },
          { quality: 'Audio Only', size: '4.2 MB', type: 'MP3' },
        ]
      });
    } catch (err) {
      setError('Failed to extract video information. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#FF003C] selection:text-white overflow-x-hidden">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#FF003C 1px, transparent 1px), linear-gradient(90deg, #FF003C 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
      
      {/* Header */}
      <header className="relative z-10 pt-12 pb-8 px-4 text-center">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-flex items-center gap-3 mb-4"
        >
          <div className="p-3 bg-[#FF003C] rounded-lg shadow-[0_0_20px_rgba(255,0,60,0.6)]">
            <Youtube className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">
            NEON<span className="text-[#FF003C]">TUBE</span>
          </h1>
        </motion.div>
        <p className="text-zinc-500 font-mono text-sm tracking-widest uppercase">
          High-Speed Extraction Protocol v2.4.0
        </p>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-4 pb-24">
        {/* Input Section */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-[#0A0A0A] border-2 border-[#FF003C]/30 p-1 rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.5)] mb-8"
        >
          <div className="flex flex-col md:flex-row gap-2">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder="PASTE YOUTUBE URL HERE..." 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-transparent py-4 px-6 text-lg font-mono focus:outline-none placeholder:text-zinc-700"
              />
              <div className="absolute bottom-0 left-0 h-[2px] bg-[#FF003C] w-0 transition-all duration-500 group-focus-within:w-full"></div>
            </div>
            <button 
              onClick={handleExtract}
              disabled={loading}
              className="bg-[#FF003C] hover:bg-[#D00030] active:scale-95 transition-all py-4 px-8 font-black uppercase tracking-tighter italic flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  GET VIDEO
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-red-950/30 border border-red-500/50 p-4 rounded-lg flex items-center gap-3 text-red-400 mb-8 overflow-hidden"
            >
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-sm font-mono">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Section */}
        <AnimatePresence>
          {videoInfo && (
            <motion.div 
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="space-y-6"
            >
              {/* Video Card */}
              <div className="bg-[#0A0A0A] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-video relative group">
                  <img 
                    src={videoInfo.thumbnail} 
                    alt={videoInfo.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h2 className="text-xl md:text-2xl font-bold leading-tight line-clamp-2 mb-1">
                      {videoInfo.title}
                    </h2>
                    <div className="flex items-center gap-3 text-zinc-400 text-sm font-mono">
                      <span className="flex items-center gap-1"><Info className="w-3 h-3" /> {videoInfo.author}</span>
                      <span className="flex items-center gap-1"><Play className="w-3 h-3" /> {videoInfo.duration}</span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-[#FF003C] px-3 py-1 text-xs font-black italic rounded">
                    HD READY
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xs font-black text-[#FF003C] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Available Formats
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {videoInfo.formats.map((format, idx) => (
                      <div 
                        key={idx}
                        className="group flex items-center justify-between p-4 bg-zinc-900/50 hover:bg-[#FF003C]/10 border border-zinc-800 hover:border-[#FF003C]/50 rounded-xl transition-all cursor-pointer"
                      >
                        <div className="flex flex-col">
                          <span className="font-bold text-lg">{format.quality}</span>
                          <span className="text-xs text-zinc-500 font-mono uppercase">{format.type} • {format.size}</span>
                        </div>
                        <button className="bg-zinc-800 group-hover:bg-[#FF003C] p-3 rounded-lg transition-colors">
                          <Download className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Success Badge */}
              <div className="flex items-center justify-center gap-2 text-emerald-500 font-mono text-xs uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4" />
                Extraction Successful
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Features / Info */}
        {!videoInfo && !loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          >
            {[
              { icon: <Download />, title: "UNLIMITED", desc: "No caps on extraction" },
              { icon: <Play />, title: "HD QUALITY", desc: "Up to 4K resolution" },
              { icon: <ExternalLink />, title: "FAST SYNC", desc: "Instant server response" }
            ].map((f, i) => (
              <div key={i} className="p-6 bg-[#0A0A0A] border border-zinc-900 rounded-xl text-center group hover:border-[#FF003C]/30 transition-colors">
                <div className="inline-flex p-3 bg-zinc-900 rounded-full mb-4 text-zinc-500 group-hover:text-[#FF003C] transition-colors">
                  {f.icon}
                </div>
                <h4 className="font-black italic text-sm mb-1">{f.title}</h4>
                <p className="text-xs text-zinc-600 font-mono">{f.desc}</p>
              </div>
            ))}
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-zinc-900 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-zinc-600 text-xs font-mono tracking-widest uppercase mb-2">
            © 2026 NEONTUBE EXTRACTION PROTOCOL
          </p>
          <p className="text-zinc-400 text-sm font-bold tracking-tighter italic">
            Created by <span className="text-white hover:text-[#FF003C] transition-colors cursor-pointer">Al Hindi Agency</span>
          </p>
        </div>
      </footer>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF003C] to-transparent opacity-50"></div>
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF003C] to-transparent opacity-50"></div>
    </div>
  );
}
