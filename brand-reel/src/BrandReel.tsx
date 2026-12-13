import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';

// ---- Palette (dark theme, color-motion: 1 primary + 1 accent + neutrals) ----
const BG = '#16151C';
const SURFACE = '#211F2B';
const TEXT = '#F4F3F7';
const MUTED = '#9A96A8';
const ACCENT = '#FFA68C';

const OVERLAP = 15; // frames, crossfade between scenes

const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

const fadeRise = (frame: number, start: number, dur = 24, rise = 18) => {
  const o = interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const y = interpolate(frame, [start, start + dur], [rise, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  return {opacity: o, transform: `translateY(${y}px)`};
};

const SceneWrapper: React.FC<{
  children: React.ReactNode;
  fadeIn?: boolean;
  fadeOut?: boolean;
}> = ({children, fadeIn = true, fadeOut = true}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const inOp = fadeIn
    ? interpolate(frame, [0, OVERLAP], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : 1;
  const outOp = fadeOut
    ? interpolate(
        frame,
        [durationInFrames - OVERLAP, durationInFrames],
        [1, 0],
        {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
      )
    : 1;
  return (
    <AbsoluteFill style={{backgroundColor: BG, opacity: Math.min(inOp, outOp)}}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- Scene 1: Intro ----
const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneWrapper fadeIn={false}>
      <div style={{textAlign: 'center'}}>
        <div
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 112,
            color: TEXT,
            letterSpacing: '-0.01em',
            ...fadeRise(frame, 10, 28),
          }}
        >
          Paridhi Agarwal
        </div>
        <div
          style={{
            marginTop: 28,
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontSize: 34,
            fontWeight: 500,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: ACCENT,
            ...fadeRise(frame, 42, 28),
          }}
        >
          Product Manager · AI Products · Cross-Industry
        </div>
      </div>
    </SceneWrapper>
  );
};

// ---- Scene 2: Stats ----
const SceneStats: React.FC = () => {
  const frame = useCurrentFrame();
  const statStyle = (start: number, end: number): React.CSSProperties => {
    const o = interpolate(frame, [start, start + 20, end - 20, end], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const y = interpolate(frame, [start, start + 20], [16, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: easeOut,
    });
    return {opacity: o, transform: `translateY(${y}px)`, gridArea: '1 / 1'};
  };
  return (
    <SceneWrapper>
      <div
        style={{
          display: 'grid',
          justifyItems: 'center',
          textAlign: 'center',
          fontFamily: 'Helvetica, Arial, sans-serif',
        }}
      >
        <div style={statStyle(15, 75)}>
          <div style={{fontSize: 140, color: ACCENT, fontWeight: 700}}>4.5+</div>
          <div style={{fontSize: 36, color: MUTED, marginTop: 12}}>years in Product</div>
        </div>
        <div style={statStyle(75, 150)}>
          <div style={{fontSize: 140, color: ACCENT, fontWeight: 700}}>15+</div>
          <div style={{fontSize: 36, color: MUTED, marginTop: 12}}>features shipped, mockup to release</div>
        </div>
      </div>
    </SceneWrapper>
  );
};

// ---- Scene 3: Pipeline ----
const SceneWord: React.FC<{text: string; start: number; color?: string}> = ({
  text,
  start,
  color = TEXT,
}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [start, start + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const x = interpolate(frame, [start, start + 18], [-16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  return (
    <span style={{opacity: o, transform: `translateX(${x}px)`, color, display: 'inline-block'}}>
      {text}
    </span>
  );
};

const ScenePipeline: React.FC = () => {
  return (
    <SceneWrapper>
      <div
        style={{
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontSize: 56,
          fontWeight: 600,
          display: 'flex',
          gap: 28,
          alignItems: 'center',
        }}
      >
        <SceneWord text="PRD" start={18} />
        <SceneWord text="→" start={48} color={ACCENT} />
        <SceneWord text="Prototype" start={66} />
        <SceneWord text="→" start={96} color={ACCENT} />
        <SceneWord text="Release" start={114} />
      </div>
    </SceneWrapper>
  );
};

// ---- Shared: product scene (logo + two-line brief) ----
const ProductScene: React.FC<{
  logo: React.ReactNode;
  name: string;
  line1: string;
  line2: string;
}> = ({logo, name, line1, line2}) => {
  const frame = useCurrentFrame();
  const logoScale = spring({frame: frame - 15, fps: 30, config: {damping: 200, mass: 0.6}});
  const logoOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <SceneWrapper>
      <div style={{textAlign: 'center', fontFamily: 'Helvetica, Arial, sans-serif'}}>
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${0.85 + logoScale * 0.15})`,
            marginBottom: 36,
          }}
        >
          {logo}
        </div>
        <div style={{fontSize: 48, color: TEXT, fontWeight: 600, ...fadeRise(frame, 45, 22)}}>
          {name}
        </div>
        <div style={{fontSize: 30, color: ACCENT, marginTop: 20, ...fadeRise(frame, 65, 22)}}>
          {line1}
        </div>
        <div style={{fontSize: 24, color: MUTED, marginTop: 10, ...fadeRise(frame, 85, 22)}}>
          {line2}
        </div>
      </div>
    </SceneWrapper>
  );
};

// ---- Scene 6: Closing ----
const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneWrapper fadeOut={false}>
      <div style={{textAlign: 'center', fontFamily: 'Helvetica, Arial, sans-serif'}}>
        <div
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 72,
            color: TEXT,
            ...fadeRise(frame, 10, 24),
          }}
        >
          Paridhi Agarwal
        </div>
        <div style={{fontSize: 26, color: ACCENT, marginTop: 24, ...fadeRise(frame, 40, 22)}}>
          paridhi.pm.agarwal@gmail.com
        </div>
        <div style={{fontSize: 22, color: MUTED, marginTop: 10, ...fadeRise(frame, 55, 22)}}>
          linkedin.com/in/paridhiagarwall
        </div>
      </div>
    </SceneWrapper>
  );
};

export const BrandReel: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <Sequence from={0} durationInFrames={135}>
        <SceneIntro />
      </Sequence>

      <Sequence from={105} durationInFrames={150}>
        <SceneStats />
      </Sequence>

      <Sequence from={225} durationInFrames={150}>
        <ScenePipeline />
      </Sequence>

      <Sequence from={345} durationInFrames={180}>
        <ProductScene
          logo={
            <Img src={staticFile('signalprompt-logo.png')} style={{width: 140, height: 140, borderRadius: 28}} />
          }
          name="SignalPrompt"
          line1="Full-stack AI SaaS platform"
          line2="Frontend, backend and recurring billing — fully live"
        />
      </Sequence>

      <Sequence from={495} durationInFrames={180}>
        <ProductScene
          logo={<Img src={staticFile('converse-ai-logo.svg')} style={{width: 140, height: 140}} />}
          name="Converse AI"
          line1="Conversational AI product"
          line2="Frontend prototype — backend in progress"
        />
      </Sequence>

      <Sequence from={645} durationInFrames={105}>
        <SceneClosing />
      </Sequence>
    </AbsoluteFill>
  );
};
