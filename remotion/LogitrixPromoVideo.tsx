import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Img, Sequence, staticFile, Easing } from 'remotion';
import './style.css';

export const LogitrixPromoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#08090C", overflow: 'hidden', perspective: '1200px' }}>
      
      {/* Background Mesh */}
      <BackgroundMesh frame={frame} />

      {/* Intro: The Cascading Stack (0-3s -> frames 0-90) */}
      <Sequence from={0} durationInFrames={120}>
        <IntroSequence frame={frame} fps={fps} />
      </Sequence>

      {/* Scene 1: Deep Dive Automation (3s-7s -> frames 90-210) */}
      <Sequence from={90} durationInFrames={130}>
        <SceneAutomation frame={frame - 90} fps={fps} />
      </Sequence>

      {/* Scene 2: Social Media Swipe (7s-11s -> frames 210-330) */}
      <Sequence from={200} durationInFrames={140}>
        <SceneSocial frame={frame - 200} fps={fps} />
      </Sequence>

      {/* Scene 3: Web vs SaaS Split & Zoom (11s-16s -> frames 330-480) */}
      <Sequence from={320} durationInFrames={170}>
        <SceneSplit frame={frame - 320} fps={fps} />
      </Sequence>

      {/* Scene 4: Fast Montage (16s-18s -> frames 480-540) */}
      <Sequence from={480} durationInFrames={60}>
        <MontageSequence frame={frame - 480} fps={fps} />
      </Sequence>

      {/* Outro (18s-20s -> frames 540-600) */}
      <Sequence from={540} durationInFrames={60}>
        <OutroSequence frame={frame - 540} fps={fps} />
      </Sequence>

    </AbsoluteFill>
  );
};

// ==========================================
// COMPONENTS
// ==========================================

const BackgroundMesh = ({ frame }: { frame: number }) => {
  const rotate = interpolate(frame, [0, 600], [0, 360], { extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', width: '200%', height: '200%', left: '-50%', top: '-50%', opacity: 0.15, 
      backgroundImage: 'linear-gradient(rgba(255,215,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.1) 1px, transparent 1px)', 
      backgroundSize: '40px 40px', transform: `rotate(${rotate * 0.05}deg) translateZ(-500px)` 
    }} />
  );
};

const IntroSequence = ({ frame, fps }: { frame: number; fps: number }) => {
  const images = [
    'img1.jpeg', 'img2.jpeg', 'img3.jpeg', 'img4.jpeg', 'img5.jpeg', 
    'automation-trust.png', 'saas-apps.png', 'social-media.png', 'web-vs-mobile.png'
  ];

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: interpolate(frame, [100, 120], [1, 0]) }}>
      {images.map((img, i) => {
        // Advanced spring math for snapping into place
        const delay = i * 4;
        const progress = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 200 } });
        const yOffset = interpolate(progress, [0, 1], [-800, i * 40 - 150]);
        const zOffset = interpolate(progress, [0, 1], [500, -i * 60]);
        const rotateX = interpolate(progress, [0, 1], [-45, 10]);

        return (
          <div key={i} style={{ position: 'absolute', width: '500px', height: '300px', borderRadius: '20px', overflow: 'hidden',
            transform: `translateY(${yOffset}px) translateZ(${zOffset}px) rotateX(${rotateX}deg)`,
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)', opacity: progress
          }}>
            <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        );
      })}
      
      {/* Kinetic Text */}
      <div style={{ position: 'absolute', zIndex: 20, transform: `scale(${spring({ frame: frame - 40, fps })})`, textShadow: '0 10px 20px rgba(0,0,0,0.8)' }}>
        <h1 style={{ fontSize: '100px', color: '#fff', margin: 0, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-2px' }}>Stepping</h1>
        <h1 style={{ fontSize: '120px', color: '#ffd700', margin: '-20px 0 0 0', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-2px' }}>UP</h1>
      </div>
    </AbsoluteFill>
  );
};

const SceneAutomation = ({ frame, fps }: { frame: number; fps: number }) => {
  const scaleIn = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const zoomOut = interpolate(frame, [100, 130], [1, 5], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [110, 130], [1, 0]);

  return (
    <AbsoluteFill style={{ opacity, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ transform: `scale(${scaleIn * zoomOut})`, width: '80%', height: '80%', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(255,215,0,0.1)' }}>
        <Img src={staticFile('automation-trust.png')} style={{ width: '100%', height: '100%', objectFit: 'contain', transform: `scale(${1 + frame * 0.002})` }} />
      </div>
      
      <div style={{ position: 'absolute', bottom: '15%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ fontSize: '80px', color: '#fff', fontWeight: 900, margin: 0, clipPath: `inset(0 ${interpolate(frame - 20, [0, 15], [100, 0])}% 0 0)` }}>AUTOMATION</h2>
        <h2 style={{ fontSize: '80px', color: '#ffd700', fontWeight: 900, margin: '-10px 0 0 0', clipPath: `inset(0 0 0 ${interpolate(frame - 30, [0, 15], [100, 0])}%)` }}>YOU CAN TRUST</h2>
      </div>
    </AbsoluteFill>
  );
};

const SceneSocial = ({ frame, fps }: { frame: number; fps: number }) => {
  const slideIn = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const xOffset = interpolate(slideIn, [0, 1], [1500, 0]);
  const opacityOut = interpolate(frame, [120, 140], [1, 0]);

  return (
    <AbsoluteFill style={{ opacity: opacityOut, justifyContent: 'center', alignItems: 'center', transform: `translateX(${xOffset}px)` }}>
      <div style={{ position: 'relative', width: '80%', height: '80%', display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
        <div style={{ width: '50%', height: '100%' }}>
          <Img src={staticFile('social-media.png')} style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(20px 0 50px rgba(0,0,0,0.5))' }} />
        </div>
        
        <div style={{ width: '50%', paddingLeft: '50px' }}>
          <h2 style={{ fontSize: '110px', color: '#fff', fontWeight: 900, lineHeight: 1 }}>EXPAND</h2>
          <h2 style={{ fontSize: '110px', color: '#ffd700', fontWeight: 900, lineHeight: 1 }}>YOUR REACH</h2>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SceneSplit = ({ frame, fps }: { frame: number; fps: number }) => {
  const leftSlide = spring({ frame, fps, config: { damping: 14 } });
  const rightSlide = spring({ frame: frame - 15, fps, config: { damping: 14 } });
  
  const leftX = interpolate(leftSlide, [0, 1], [-1000, 0]);
  const rightX = interpolate(rightSlide, [0, 1], [1000, 0]);
  
  const scaleOut = interpolate(frame, [140, 170], [1, 4], { extrapolateRight: 'clamp' });
  const opacityOut = interpolate(frame, [150, 170], [1, 0]);

  return (
    <AbsoluteFill style={{ opacity: opacityOut, transform: `scale(${scaleOut})` }}>
      {/* Left Side */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: '50%', height: '100%', transform: `translateX(${leftX}px)`, background: '#111', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Img src={staticFile('web-vs-mobile.png')} style={{ width: '90%', height: '90%', objectFit: 'contain' }} />
        <h2 style={{ position: 'absolute', top: '10%', fontSize: '70px', color: '#fff', fontWeight: 900 }}>WEB & MOBILE</h2>
      </div>

      {/* Right Side */}
      <div style={{ position: 'absolute', right: 0, top: 0, width: '50%', height: '100%', transform: `translateX(${rightX}px)`, background: '#1a1811', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Img src={staticFile('saas-apps.png')} style={{ width: '90%', height: '90%', objectFit: 'contain' }} />
        <h2 style={{ position: 'absolute', bottom: '10%', fontSize: '70px', color: '#ffd700', fontWeight: 900 }}>CUSTOM SAAS</h2>
      </div>
      
      {/* Divider */}
      <div style={{ position: 'absolute', left: '50%', top: 0, width: '4px', height: '100%', background: '#ffd700', transform: `scaleY(${spring({ frame: frame - 30, fps })})` }} />
    </AbsoluteFill>
  );
};

const MontageSequence = ({ frame, fps }: { frame: number; fps: number }) => {
  const images = ['img1.jpeg', 'img2.jpeg', 'img3.jpeg', 'img4.jpeg', 'img5.jpeg'];
  const index = Math.floor(frame / 12) % images.length; // Flash every 12 frames
  
  const opacity = interpolate(frame, [0, 5, 50, 60], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ opacity, justifyContent: 'center', alignItems: 'center', background: '#000' }}>
      <Img src={staticFile(images[index])} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, transform: `scale(${1 + (frame % 12) * 0.02})` }} />
      <h1 style={{ position: 'absolute', fontSize: '150px', color: '#fff', mixBlendMode: 'overlay', fontWeight: 900 }}>ENDLESS</h1>
    </AbsoluteFill>
  );
};

const OutroSequence = ({ frame, fps }: { frame: number; fps: number }) => {
  const scale = spring({ frame, fps, config: { damping: 12 } });
  
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', background: '#08090C' }}>
      <div style={{ transform: `scale(${scale})`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Img src={staticFile('logo.png')} style={{ width: '150px', height: '150px', filter: 'drop-shadow(0 0 30px rgba(255,215,0,0.5))' }} />
        <h1 style={{ fontSize: '50px', color: '#fff', fontWeight: 900, marginTop: '30px', letterSpacing: '2px' }}>
          WE BUILD. WE AUTOMATE. <span style={{ color: '#ffd700' }}>WE SCALE.</span>
        </h1>
        <p style={{ fontSize: '24px', color: '#888', marginTop: '10px', letterSpacing: '4px' }}>LOGITRIXSOLUTIONS.COM</p>
      </div>
    </AbsoluteFill>
  );
};
