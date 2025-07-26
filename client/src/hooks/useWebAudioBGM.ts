import { useState, useEffect, useRef, useCallback } from 'react';

interface WebAudioBGMOptions {
  volume?: number;
  autoPlay?: boolean;
}

export function useWebAudioBGM(options: WebAudioBGMOptions = {}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(options.volume || 0.2);
  const [isSupported, setIsSupported] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 웹 오디오 API 지원 확인
  useEffect(() => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    setIsSupported(!!AudioContext);
  }, []);

  // 80년대 스타일 음표 재생
  const playRetroNote = useCallback((audioContext: AudioContext, gainNode: GainNode, frequency: number, duration: number, startTime: number, waveType: OscillatorType = 'square') => {
    const osc = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    
    osc.type = waveType;
    osc.frequency.value = frequency;
    
    // 80년대 스타일 엔벨로프
    envelope.gain.setValueAtTime(0, startTime);
    envelope.gain.linearRampToValueAtTime(0.3, startTime + 0.01);
    envelope.gain.exponentialRampToValueAtTime(0.1, startTime + duration * 0.8);
    envelope.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    
    osc.connect(envelope);
    envelope.connect(gainNode);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  }, []);

  // 80년대 게임 멜로디 패턴
  const playRetroMelody = useCallback((audioContext: AudioContext, gainNode: GainNode) => {
    const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // C4, D4, E4, G4, A4, C5
    const melodyPattern = [0, 2, 4, 2, 3, 1, 4, 3, 0, 2, 1, 0];
    const bassPattern = [0, 0, 1, 1];
    
    let currentTime = audioContext.currentTime;
    
    // 메인 멜로디
    melodyPattern.forEach((noteIndex, i) => {
      const startTime = currentTime + (i * 0.3);
      playRetroNote(audioContext, gainNode, notes[noteIndex], 0.25, startTime, 'square');
    });
    
    // 베이스 라인
    bassPattern.forEach((noteIndex, i) => {
      const startTime = currentTime + (i * 0.9);
      playRetroNote(audioContext, gainNode, notes[noteIndex] * 0.5, 0.8, startTime, 'square');
    });
    
    // 아르페지오
    [0, 2, 4, 2].forEach((noteIndex, i) => {
      const startTime = currentTime + 3.0 + (i * 0.15);
      playRetroNote(audioContext, gainNode, notes[noteIndex] * 2, 0.1, startTime, 'triangle');
    });
  }, [playRetroNote]);

  // 80년대 드럼 비트
  const playRetroDrums = useCallback((audioContext: AudioContext, gainNode: GainNode) => {
    const currentTime = audioContext.currentTime;
    
    // 킥 드럼 (저주파 사인파)
    [0, 1, 2, 3].forEach(beat => {
      const osc = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(60, currentTime + beat);
      osc.frequency.exponentialRampToValueAtTime(30, currentTime + beat + 0.1);
      
      envelope.gain.setValueAtTime(0.4, currentTime + beat);
      envelope.gain.exponentialRampToValueAtTime(0.001, currentTime + beat + 0.2);
      
      osc.connect(envelope);
      envelope.connect(gainNode);
      
      osc.start(currentTime + beat);
      osc.stop(currentTime + beat + 0.2);
    });
    
    // 스네어 (고주파 노이즈)
    [1, 3].forEach(beat => {
      const osc = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      
      osc.type = 'square';
      osc.frequency.value = 200;
      filter.type = 'highpass';
      filter.frequency.value = 2000;
      
      envelope.gain.setValueAtTime(0.2, currentTime + beat);
      envelope.gain.exponentialRampToValueAtTime(0.001, currentTime + beat + 0.1);
      
      osc.connect(filter);
      filter.connect(envelope);
      envelope.connect(gainNode);
      
      osc.start(currentTime + beat);
      osc.stop(currentTime + beat + 0.1);
    });
  }, []);

  // BGM 시작
  const startBGM = useCallback(async () => {
    if (!isSupported) return;

    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;

      // 메인 게인 노드
      const gainNode = audioContext.createGain();
      gainNode.gain.value = volume;
      gainNode.connect(audioContext.destination);
      gainNodeRef.current = gainNode;

      // 80년대 게임 음악 재생
      const playPattern = () => {
        if (audioContextRef.current && gainNodeRef.current) {
          playRetroMelody(audioContext, gainNode);
          playRetroDrums(audioContext, gainNode);
        }
      };
      
      // 즉시 재생
      playPattern();
      
      // 4초마다 반복
      const interval = setInterval(playPattern, 4000);
      intervalRef.current = interval;

      setIsPlaying(true);
      
    } catch (error) {
      console.log('BGM 시작 실패:', error);
    }
  }, [isSupported, volume, playRetroMelody, playRetroDrums]);

  // BGM 정지
  const stopBGM = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    setIsPlaying(false);
  }, []);

  // BGM 토글
  const toggle = useCallback(() => {
    if (isPlaying) {
      stopBGM();
    } else {
      startBGM();
    }
  }, [isPlaying, startBGM, stopBGM]);

  // 볼륨 조절
  const changeVolume = useCallback((newVolume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setVolume(clampedVolume);
    
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = clampedVolume;
    }
  }, []);

  // 정리
  useEffect(() => {
    return () => {
      stopBGM();
    };
  }, [stopBGM]);

  return {
    isPlaying,
    volume,
    isSupported,
    toggle,
    changeVolume,
    start: startBGM,
    stop: stopBGM
  };
}