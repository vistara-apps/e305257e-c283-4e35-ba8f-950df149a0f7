'use client';

import { useState } from 'react';
import { Sparkles, Download, Share2, Loader2, X } from 'lucide-react';

export function BRollGenerator() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate B-roll generation
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    setGeneratedVideo('https://example.com/video-preview.mp4');
    setIsGenerating(false);
  };

  const handleDownload = () => {
    // Implement download logic
    console.log('Downloading high-res video...');
  };

  const handleShare = () => {
    // Implement Farcaster share logic
    console.log('Sharing to Farcaster...');
  };

  return (
    <div className="space-y-6">
      {/* Generator Section */}
      <div className="bg-surface rounded-lg p-8 border border-primary/10">
        <h2 className="text-2xl font-semibold text-fg mb-6">Generate B-Roll</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-fg/70 mb-2">
              Describe Your B-Roll Scene
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., 'Character flying through space with stars', 'Character dancing in a vibrant city'..."
              className="w-full px-4 py-3 bg-bg border border-surface rounded-lg text-fg placeholder:text-fg/30 focus:outline-none focus:border-primary transition-all resize-none"
              rows={4}
            />
          </div>

          <div className="flex items-center justify-between bg-bg rounded-lg p-4 border border-primary/10">
            <div>
              <h3 className="text-sm font-semibold text-fg mb-1">Generation Cost</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-primary">$0.25</span>
                <span className="text-fg/50 text-sm">USDC per clip</span>
              </div>
            </div>
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="px-6 py-3 bg-primary hover:bg-accent disabled:bg-surface disabled:text-fg/50 text-white rounded-lg transition-all font-semibold flex items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Preview
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      {generatedVideo && (
        <div className="bg-surface rounded-lg p-8 border border-primary/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-fg">Preview & Download</h2>
            <button
              onClick={() => setGeneratedVideo(null)}
              className="p-2 hover:bg-bg rounded-lg transition-all"
            >
              <X className="w-5 h-5 text-fg/50" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Video Preview */}
            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-fg/70">Video Preview</p>
                  <p className="text-sm text-fg/50 mt-2">Low-resolution preview</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={handleDownload}
                className="px-6 py-4 bg-primary hover:bg-accent text-white rounded-lg transition-all font-semibold flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download High-Res ($0.50 USDC)
              </button>
              
              <button
                onClick={handleShare}
                className="px-6 py-4 bg-surface hover:bg-bg text-fg rounded-lg transition-all font-semibold flex items-center justify-center gap-2 border border-primary/20"
              >
                <Share2 className="w-5 h-5" />
                Share on Farcaster
              </button>
            </div>

            <p className="text-xs text-fg/50 text-center">
              High-resolution download includes full quality video with no watermark
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
