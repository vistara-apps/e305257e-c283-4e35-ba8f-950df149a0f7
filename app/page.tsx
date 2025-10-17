'use client';

import { useState } from 'react';
import { Upload, Sparkles, Download, Share2 } from 'lucide-react';
import { FileUpload } from './components/FileUpload';
import { CharacterPreview } from './components/CharacterPreview';
import { BRollGenerator } from './components/BRollGenerator';
import { Header } from './components/Header';

type Step = 'upload' | 'character' | 'broll';

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [characterCreated, setCharacterCreated] = useState(false);

  const handleImageUpload = (imageUrl: string) => {
    setUploadedImage(imageUrl);
    setCurrentStep('character');
  };

  const handleCharacterCreated = () => {
    setCharacterCreated(true);
    setCurrentStep('broll');
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-fg mb-4">
            AI B-Roll Foundry
          </h1>
          <p className="text-xl text-fg/70 max-w-2xl mx-auto">
            Create personalized AI characters and generate custom B-roll clips for your social content
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center items-center gap-4 mb-12">
          <StepIndicator 
            icon={<Upload className="w-5 h-5" />}
            label="Upload Image"
            active={currentStep === 'upload'}
            completed={uploadedImage !== null}
          />
          <div className="w-12 h-0.5 bg-surface" />
          <StepIndicator 
            icon={<Sparkles className="w-5 h-5" />}
            label="Create Character"
            active={currentStep === 'character'}
            completed={characterCreated}
          />
          <div className="w-12 h-0.5 bg-surface" />
          <StepIndicator 
            icon={<Download className="w-5 h-5" />}
            label="Generate B-Roll"
            active={currentStep === 'broll'}
            completed={false}
          />
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {currentStep === 'upload' && (
            <FileUpload onImageUpload={handleImageUpload} />
          )}

          {currentStep === 'character' && uploadedImage && (
            <CharacterPreview 
              imageUrl={uploadedImage}
              onCharacterCreated={handleCharacterCreated}
            />
          )}

          {currentStep === 'broll' && characterCreated && (
            <BRollGenerator />
          )}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <FeatureCard
            icon={<Sparkles className="w-8 h-8 text-primary" />}
            title="AI Character Creation"
            description="Transform your images into unique AI characters with advanced machine learning"
          />
          <FeatureCard
            icon={<Download className="w-8 h-8 text-primary" />}
            title="Custom B-Roll"
            description="Generate high-quality B-roll clips tailored to your content needs"
          />
          <FeatureCard
            icon={<Share2 className="w-8 h-8 text-primary" />}
            title="Farcaster Integration"
            description="Share your creations directly to Farcaster with one click"
          />
        </div>
      </main>
    </div>
  );
}

function StepIndicator({ 
  icon, 
  label, 
  active, 
  completed 
}: { 
  icon: React.ReactNode; 
  label: string; 
  active: boolean; 
  completed: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div 
        className={`
          w-12 h-12 rounded-full flex items-center justify-center transition-all
          ${active ? 'bg-primary text-white' : completed ? 'bg-success text-white' : 'bg-surface text-fg/50'}
        `}
      >
        {icon}
      </div>
      <span className={`text-sm ${active ? 'text-primary font-semibold' : 'text-fg/70'}`}>
        {label}
      </span>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) {
  return (
    <div className="bg-surface rounded-lg p-6 border border-primary/10 hover:border-primary/30 transition-all">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-fg mb-2">{title}</h3>
      <p className="text-fg/70">{description}</p>
    </div>
  );
}
