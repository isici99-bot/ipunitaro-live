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
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null);

  // 웹 오디오 API 지원 확인
  useEffect(() => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    setIsSupported(!!AudioContext);
  }, []);

  // 브라운 노이즈 생성
  const createBrownNoise = useCallback((audioContext: AudioContext, duration: number = 60) => {
    const bufferSize = audioContext.sampleRate * duration;
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = lastOut = (lastOut + (0.02 * white)) / 1.02;
      data[i] *= 3.5; // 볼륨 조정
      data[i] = Math.max(-1, Math.min(1, data[i])); // 클리핑 방지
    }
    
    return buffer;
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

      // 기본 드론 톤들 (신비로운 화성)
      const frequencies = [55, 82.4, 110, 165]; // A1, E2, A2, E3
      const oscillators: OscillatorNode[] = [];

      frequencies.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator();
        const oscGain = audioContext.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.value = freq;
        
        // 각 오실레이터마다 다른 볼륨
        const volumes = [0.15, 0.12, 0.08, 0.06];
        oscGain.gain.value = volumes[index] || 0.05;
        
        oscillator.connect(oscGain);
        oscGain.connect(gainNode);
        
        // 부드러운 시작
        oscillator.start();
        oscillators.push(oscillator);
      });

      oscillatorsRef.current = oscillators;

      // 브라운 노이즈 추가 (대기감)
      const noiseBuffer = createBrownNoise(audioContext);
      const noiseSource = audioContext.createBufferSource();
      const noiseGain = audioContext.createGain();
      
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;
      noiseGain.gain.value = 0.03;
      
      noiseSource.connect(noiseGain);
      noiseGain.connect(gainNode);
      noiseSource.start();
      
      noiseNodeRef.current = noiseSource;

      setIsPlaying(true);
      
    } catch (error) {
      console.log('BGM 시작 실패:', error);
    }
  }, [isSupported, volume, createBrownNoise]);

  // BGM 정지
  const stopBGM = useCallback(() => {
    if (oscillatorsRef.current.length > 0) {
      oscillatorsRef.current.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {
          // 이미 정지된 경우 무시
        }
      });
      oscillatorsRef.current = [];
    }

    if (noiseNodeRef.current) {
      try {
        noiseNodeRef.current.stop();
      } catch (e) {
        // 이미 정지된 경우 무시
      }
      noiseNodeRef.current = null;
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