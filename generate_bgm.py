#!/usr/bin/env python3
"""
Generate mystical ambient BGM for tarot app using pure Python
Creates a soothing 3-minute ambient soundscape
"""

import math
import wave
import struct
import random

def generate_sine_wave(frequency, duration, sample_rate=44100, amplitude=0.3):
    """Generate a sine wave"""
    frames = int(duration * sample_rate)
    wav_data = []
    
    for i in range(frames):
        t = i / sample_rate
        value = amplitude * math.sin(2 * math.pi * frequency * t)
        wav_data.append(value)
    
    return wav_data

def generate_brown_noise(duration, sample_rate=44100, amplitude=0.1):
    """Generate brown noise for ambient texture"""
    frames = int(duration * sample_rate)
    wav_data = []
    last_value = 0
    
    for i in range(frames):
        # Brown noise - correlated random walk
        white = random.random() * 2 - 1
        last_value = (last_value + white * 0.02) * 0.996
        wav_data.append(last_value * amplitude)
    
    return wav_data

def apply_envelope(data, attack=0.5, decay=0.2, sustain=0.7, release=1.0):
    """Apply ADSR envelope to audio data"""
    length = len(data)
    result = []
    
    # Calculate phase lengths
    attack_len = int(length * 0.1)
    decay_len = int(length * 0.1) 
    sustain_len = length - attack_len - decay_len - int(length * 0.2)
    release_len = length - attack_len - decay_len - sustain_len
    
    for i, sample in enumerate(data):
        if i < attack_len:
            # Attack phase
            envelope = (i / attack_len) * attack
        elif i < attack_len + decay_len:
            # Decay phase
            progress = (i - attack_len) / decay_len
            envelope = attack - (attack - sustain) * progress
        elif i < attack_len + decay_len + sustain_len:
            # Sustain phase
            envelope = sustain
        else:
            # Release phase
            progress = (i - attack_len - decay_len - sustain_len) / release_len
            envelope = sustain * (1 - progress)
        
        result.append(sample * envelope)
    
    return result

def mix_tracks(tracks):
    """Mix multiple audio tracks together"""
    if not tracks:
        return []
    
    max_len = max(len(track) for track in tracks)
    mixed = [0] * max_len
    
    for track in tracks:
        for i in range(len(track)):
            mixed[i] += track[i]
    
    # Normalize to prevent clipping
    max_val = max(abs(x) for x in mixed)
    if max_val > 1.0:
        mixed = [x / max_val * 0.8 for x in mixed]
    
    return mixed

def generate_mystical_bgm(duration=180, sample_rate=44100):
    """Generate mystical ambient BGM"""
    print("Generating mystical BGM...")
    
    # Base drone (fundamental frequencies)
    drone1 = generate_sine_wave(55, duration, sample_rate, 0.15)  # A1
    drone2 = generate_sine_wave(82.4, duration, sample_rate, 0.12)  # E2
    drone3 = generate_sine_wave(110, duration, sample_rate, 0.08)  # A2
    
    # Add some harmonics for richness
    harmonic1 = generate_sine_wave(165, duration, sample_rate, 0.06)  # E3
    harmonic2 = generate_sine_wave(220, duration, sample_rate, 0.04)  # A3
    
    # Ambient texture
    noise = generate_brown_noise(duration, sample_rate, 0.08)
    
    # Apply gentle envelopes
    drone1 = apply_envelope(drone1, 0.8, 0.1, 0.9, 0.8)
    drone2 = apply_envelope(drone2, 0.7, 0.15, 0.85, 0.9)
    drone3 = apply_envelope(drone3, 0.9, 0.05, 0.95, 0.7)
    
    # Mix all components
    tracks = [drone1, drone2, drone3, harmonic1, harmonic2, noise]
    mixed_audio = mix_tracks(tracks)
    
    return mixed_audio

def save_wav(filename, audio_data, sample_rate=44100):
    """Save audio data as WAV file"""
    print(f"Saving to {filename}...")
    
    with wave.open(filename, 'w') as wav_file:
        wav_file.setnchannels(1)  # Mono
        wav_file.setsampwidth(2)  # 16-bit
        wav_file.setframerate(sample_rate)
        
        # Convert to 16-bit integers
        for sample in audio_data:
            # Clamp and convert to 16-bit signed integer
            int_sample = int(max(-1.0, min(1.0, sample)) * 32767)
            wav_file.writeframes(struct.pack('<h', int_sample))

if __name__ == "__main__":
    # Generate 3-minute mystical ambient BGM
    bgm_data = generate_mystical_bgm(duration=180)  # 3 minutes
    save_wav("client/public/audio/mystical-ambient.wav", bgm_data)
    print("BGM generation complete!")
    print("Generated: client/public/audio/mystical-ambient.wav")
    print("Duration: 3 minutes")
    print("Format: WAV, 44.1kHz, 16-bit, Mono")