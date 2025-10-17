'use client';

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface CharacterPreviewProps {
  imageUrl: string;
  onCharacterCreated: () => void;
}

export function CharacterPreview({ imageUrl, onCharacterCreated }: CharacterPreviewProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [prompt, setPrompt] = useState('');

  const handleCreateCharacter = async () => {
    setIsCreating(true);
    
    // Simulate character creation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsCreating(false);
    onCharacterCreated();
  };

  return (
    <div className="bg-surface rounded-lg p-8 border border-primary/10">
      <h2 className="text-2xl font-semibold text-fg mb-6">Create Your AI Character</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Preview */}
        <div>
          <label className="block text-sm font-medium text-fg/70 mb-2">
            Uploaded Image
          </label>
          <div className="relative w-full aspect-square bg-black rounded-lg overflow-hidden">
            <img 
              src={imageUrl} 
              alt="Character base" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Character Options */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-fg/70 mb-2">
              Character Style (Optional)
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your character's style, personality, or appearance..."
              className="w-full px-4 py-3 bg-bg border border-surface rounded-lg text-fg placeholder:text-fg/30 focus:outline-none focus:border-primary transition-all resize-none"
              rows={4}
            />
          </div>

          <div className="bg-bg rounded-lg p-4 border border-primary/10">
            <h3 className="text-sm font-semibold text-fg mb-2">Charge per Generation</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary">$0.50</span>
              <span className="text-fg/50">USDC</span>
            </div>
            <p className="text-xs text-fg/50 mt-2">
              Gas fees sponsored by Coinbase Paymaster
            </p>
          </div>

          <button
            onClick={handleCreateCharacter}
            disabled={isCreating}
            className="w-full px-6 py-4 bg-primary hover:bg-accent disabled:bg-surface disabled:text-fg/50 text-white rounded-lg transition-all font-semibold flex items-center justify-center gap-2"
          >
            {isCreating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Creating Character...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Create Character
              </>
            )}
          </button>

          <p className="text-xs text-fg/50 text-center">
            Your character will be minted as an NFT on Base
          </p>
        </div>
      </div>
    </div>
  );
}
