
import React from 'react';
import { PlayIcon, PauseIcon, StopIcon, LoadingSpinnerIcon } from './Icons';

interface AudioControllerProps {
  isPlaying: boolean;
  isLoading: boolean;
  onTogglePlay: () => void;
  onStop: () => void;
}

const AudioController: React.FC<AudioControllerProps> = ({ isPlaying, isLoading, onTogglePlay, onStop }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-gray-800 bg-opacity-80 backdrop-blur-sm shadow-lg p-4 flex justify-center items-center gap-6">
        <button
          onClick={onStop}
          className="text-gray-400 hover:text-white transition-colors p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label="Stop playback"
        >
          <StopIcon className="w-6 h-6" />
        </button>

        <button
          onClick={onTogglePlay}
          disabled={isLoading}
          className="bg-red-700 hover:bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-xl transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 disabled:bg-red-900"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isLoading ? (
            <LoadingSpinnerIcon className="w-8 h-8" />
          ) : isPlaying ? (
            <PauseIcon className="w-8 h-8" />
          ) : (
            <PlayIcon className="w-8 h-8" />
          )}
        </button>

        <div className="w-6 h-6"></div> {/* Spacer to balance the stop button */}
      </div>
    </div>
  );
};

export default AudioController;
