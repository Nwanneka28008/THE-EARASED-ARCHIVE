import { useState, useRef, useCallback, useEffect } from 'react';
import { decode, decodeAudioData } from '../utils/audioUtils';

// A workaround for webkitAudioContext in Safari
// Fix: Cast window to any to access webkitAudioContext for older Safari versions without TypeScript errors.
const AudioContext = window.AudioContext || (window as any).webkitAudioContext;

export const useAudioPlayback = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const stop = useCallback(() => {
    if (sourceNodeRef.current) {
      sourceNodeRef.current.onended = null; // Prevent onended from firing on manual stop
      sourceNodeRef.current.stop();
      sourceNodeRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().then(() => {
        audioContextRef.current = null;
      });
    }
    setIsPlaying(false);
  }, []);

  const play = useCallback(async (base64Audio: string) => {
    if (isPlaying) {
      stop();
    }
    
    try {
      const context = new AudioContext({ sampleRate: 24000 });
      audioContextRef.current = context;

      const rawAudio = decode(base64Audio);
      const audioBuffer = await decodeAudioData(rawAudio, context, 24000, 1);
      
      const source = context.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(context.destination);
      
      source.onended = () => {
        setIsPlaying(false);
        sourceNodeRef.current = null;
        if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
            audioContextRef.current.close();
            audioContextRef.current = null;
        }
      };

      source.start();
      sourceNodeRef.current = source;
      setIsPlaying(true);
    } catch (error) {
      console.error("Error playing audio:", error);
      setIsPlaying(false);
    }
  }, [isPlaying, stop]);

  const pause = useCallback(() => {
    if (audioContextRef.current && audioContextRef.current.state === 'running') {
      audioContextRef.current.suspend().then(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const resume = useCallback(() => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume().then(() => {
        setIsPlaying(true);
      });
    }
  }, []);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      stop();
    };
  }, [stop]);

  return { isPlaying, play, stop, pause, resume };
};
