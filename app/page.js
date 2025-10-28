'use client';

import { useState, useEffect, useRef } from 'react';

const storyScenes = [
  {
    text: "You wake up at 3:33 AM...",
    background: "#000000",
    duration: 3000,
    sound: "heartbeat"
  },
  {
    text: "Your phone screen glows in the darkness.",
    background: "#0a0a0a",
    duration: 3500,
    sound: "static"
  },
  {
    text: "1 NEW MESSAGE",
    background: "#1a0000",
    duration: 3000,
    sound: "notification",
    glitch: true
  },
  {
    text: "From: UNKNOWN",
    background: "#2a0000",
    duration: 3500,
    sound: "whisper"
  },
  {
    text: '"I can see you..."',
    background: "#330000",
    duration: 4000,
    sound: "breathing",
    shake: true
  },
  {
    text: "You look around your room.",
    background: "#1a1a1a",
    duration: 3000,
    sound: "creak"
  },
  {
    text: "Everything seems normal.",
    background: "#0f0f0f",
    duration: 3000,
    sound: "silence"
  },
  {
    text: "Another message arrives...",
    background: "#1a0000",
    duration: 3500,
    sound: "notification",
    glitch: true
  },
  {
    text: '"Behind you..."',
    background: "#440000",
    duration: 4000,
    sound: "scream",
    shake: true,
    flash: true
  },
  {
    text: "You slowly turn around...",
    background: "#000000",
    duration: 4500,
    sound: "heartbeat"
  },
  {
    text: "Nothing there.",
    background: "#050505",
    duration: 3000,
    sound: "relief"
  },
  {
    text: "Just your reflection in the mirror.",
    background: "#0a0a0a",
    duration: 4000,
    sound: "breathing"
  },
  {
    text: "But something is wrong...",
    background: "#1a0000",
    duration: 3500,
    sound: "tension"
  },
  {
    text: "Your reflection...",
    background: "#2a0000",
    duration: 3000,
    sound: "whisper"
  },
  {
    text: "IT'S NOT MOVING WITH YOU",
    background: "#550000",
    duration: 4000,
    sound: "scream",
    shake: true,
    flash: true,
    glitch: true
  },
  {
    text: "It smiles.",
    background: "#000000",
    duration: 5000,
    sound: "evil_laugh",
    finalScene: true
  }
];

export default function HorrorStory() {
  const [currentScene, setCurrentScene] = useState(-1);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
  }, []);

  const playSound = (type) => {
    if (!audioContextRef.current) return;

    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    switch(type) {
      case 'heartbeat':
        oscillator.frequency.value = 80;
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.3);
        break;
      case 'notification':
        oscillator.frequency.value = 800;
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.1);
        break;
      case 'static':
        oscillator.type = 'sawtooth';
        oscillator.frequency.value = 100;
        gainNode.gain.value = 0.05;
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.5);
        break;
      case 'scream':
        oscillator.frequency.value = 1200;
        gainNode.gain.setValueAtTime(0.4, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.5);
        break;
      default:
        oscillator.frequency.value = 200;
        gainNode.gain.value = 0.1;
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.2);
    }
  };

  const startStory = () => {
    setStarted(true);
    setIsPlaying(true);
    setCurrentScene(0);
  };

  useEffect(() => {
    if (!isPlaying || currentScene < 0 || currentScene >= storyScenes.length) return;

    const scene = storyScenes[currentScene];

    if (scene.sound) {
      playSound(scene.sound);
    }

    const timer = setTimeout(() => {
      if (currentScene < storyScenes.length - 1) {
        setCurrentScene(currentScene + 1);
      } else {
        setIsPlaying(false);
      }
    }, scene.duration);

    return () => clearTimeout(timer);
  }, [currentScene, isPlaying]);

  if (!started) {
    return (
      <div style={styles.container}>
        <div style={styles.startScreen}>
          <h1 style={styles.title}>THE LAST MESSAGE</h1>
          <p style={styles.warning}>⚠ Warning: Contains horror elements ⚠</p>
          <button onClick={startStory} style={styles.startButton}>
            BEGIN
          </button>
          <p style={styles.instruction}>Use headphones for best experience</p>
        </div>
      </div>
    );
  }

  if (currentScene < 0 || currentScene >= storyScenes.length) {
    return (
      <div style={styles.container}>
        <div style={styles.endScreen}>
          <h1 style={styles.endTitle}>THE END?</h1>
          <button onClick={() => {
            setCurrentScene(-1);
            setStarted(false);
            setIsPlaying(false);
          }} style={styles.restartButton}>
            START OVER
          </button>
        </div>
      </div>
    );
  }

  const scene = storyScenes[currentScene];

  return (
    <div
      style={{
        ...styles.container,
        background: scene.background,
        animation: scene.shake ? 'shake 0.5s infinite' : 'none'
      }}
    >
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        @keyframes shake {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(5px, 5px) rotate(1deg); }
          50% { transform: translate(0, 0) rotate(0deg); }
          75% { transform: translate(-5px, 5px) rotate(-1deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        @keyframes flash {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>

      <div
        style={{
          ...styles.sceneText,
          animation: scene.glitch
            ? 'glitch 0.3s infinite, fadeIn 0.5s ease-out'
            : 'fadeIn 0.5s ease-out',
          fontSize: scene.finalScene ? '3rem' : '2rem',
          color: scene.flash ? '#ff0000' : '#ffffff',
          textShadow: scene.finalScene
            ? '0 0 20px #ff0000, 0 0 40px #ff0000'
            : '0 0 10px rgba(255, 255, 255, 0.5)'
        }}
      >
        {scene.text}
      </div>

      {scene.flash && (
        <div style={{
          ...styles.flashOverlay,
          animation: 'flash 0.3s infinite'
        }} />
      )}

      <div style={styles.progressBar}>
        <div
          style={{
            ...styles.progress,
            width: `${((currentScene + 1) / storyScenes.length) * 100}%`
          }}
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#000',
    color: '#fff',
    fontFamily: "'Courier New', monospace",
    position: 'relative',
    overflow: 'hidden'
  },
  startScreen: {
    textAlign: 'center',
    padding: '40px',
    animation: 'pulse 2s infinite'
  },
  title: {
    fontSize: '4rem',
    marginBottom: '30px',
    color: '#8b0000',
    textShadow: '0 0 20px #ff0000',
    letterSpacing: '5px'
  },
  warning: {
    fontSize: '1.2rem',
    color: '#ff4444',
    marginBottom: '40px',
    animation: 'pulse 1.5s infinite'
  },
  startButton: {
    fontSize: '1.5rem',
    padding: '15px 60px',
    background: '#8b0000',
    color: '#fff',
    border: '2px solid #ff0000',
    cursor: 'pointer',
    fontFamily: "'Courier New', monospace",
    letterSpacing: '3px',
    transition: 'all 0.3s',
    boxShadow: '0 0 20px rgba(255, 0, 0, 0.5)'
  },
  instruction: {
    marginTop: '30px',
    fontSize: '0.9rem',
    color: '#666'
  },
  sceneText: {
    fontSize: '2rem',
    textAlign: 'center',
    padding: '40px',
    maxWidth: '800px',
    lineHeight: '1.6',
    letterSpacing: '2px'
  },
  flashOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: '#ff0000',
    opacity: 0.3,
    pointerEvents: 'none'
  },
  progressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'rgba(255, 255, 255, 0.1)'
  },
  progress: {
    height: '100%',
    background: '#8b0000',
    transition: 'width 0.3s',
    boxShadow: '0 0 10px #ff0000'
  },
  endScreen: {
    textAlign: 'center',
    animation: 'fadeIn 1s ease-out'
  },
  endTitle: {
    fontSize: '4rem',
    color: '#8b0000',
    textShadow: '0 0 30px #ff0000',
    marginBottom: '40px',
    animation: 'pulse 2s infinite'
  },
  restartButton: {
    fontSize: '1.2rem',
    padding: '12px 40px',
    background: '#1a1a1a',
    color: '#fff',
    border: '2px solid #8b0000',
    cursor: 'pointer',
    fontFamily: "'Courier New', monospace",
    letterSpacing: '2px'
  }
};
