
import React, { useState, useMemo } from 'react';
import { generateSpeechFromText } from './services/geminiService';
import { useAudioPlayback } from './hooks/useAudioPlayback';
import Header from './components/Header';
import ContentSection from './components/ContentSection';
import AudioController from './components/AudioController';
import { storyContent } from './constants';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasGeneratedAudio, setHasGeneratedAudio] = useState(false);

  const { isPlaying, play, stop, pause, resume } = useAudioPlayback();

  const fullStoryText = useMemo(() => {
    return storyContent.map(section => `${section.title}\n${section.paragraphs.join('\n')}`).join('\n\n');
  }, []);

  const handleListen = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const audioData = await generateSpeechFromText(fullStoryText);
      if (audioData) {
        play(audioData);
        setHasGeneratedAudio(true);
      } else {
        throw new Error('Received no audio data from the API.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error('TTS Generation Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      pause();
    } else {
      resume();
    }
  };
  
  const handleStop = () => {
    stop();
    setHasGeneratedAudio(false);
  };


  return (
    <div className="min-h-screen bg-gray-900 text-gray-300 transition-all duration-500">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-32">
        <Header />

        {!hasGeneratedAudio && (
            <div className="text-center my-8">
                <button
                onClick={handleListen}
                disabled={isLoading}
                className="sans-serif bg-red-800 hover:bg-red-700 disabled:bg-red-900 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50"
                >
                {isLoading ? 'Generating Narration...' : 'Listen to the Story'}
                </button>
            </div>
        )}

        {error && (
            <div className="my-4 p-4 bg-red-900 border border-red-700 text-red-200 rounded-lg text-center">
                <p className="font-bold">Error</p>
                <p>{error}</p>
            </div>
        )}
        
        <div className="space-y-12">
          {storyContent.map((section, index) => (
            <ContentSection
              key={index}
              title={section.title}
              paragraphs={section.paragraphs}
              imageUrl={section.imageUrl}
            />
          ))}
        </div>
      </main>

      {hasGeneratedAudio && (
        <AudioController
          isPlaying={isPlaying}
          isLoading={isLoading}
          onTogglePlay={handleTogglePlay}
          onStop={handleStop}
        />
      )}
    </div>
  );
};

export default App;
