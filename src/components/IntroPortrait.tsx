import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Captions, Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useInView } from 'motion/react';
import { useSiteMotion } from './Motion';

const seenKey = 'portfolio:welcome:v1';
const movie = '/intro/welcome.mp4';
type IntroScene = ReturnType<typeof import('./introScene').mountIntro>;

function hasPlayed() {
  try { return sessionStorage.getItem(seenKey) === '1'; }
  catch { return false; }
}

export function IntroPortrait({ covered }: { covered: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<IntroScene | null>(null);
  const { enabled, reduced, toggle } = useSiteMotion();
  const inView = useInView(host, { amount: 0.4 });
  const [hidden, setHidden] = useState(document.hidden);
  const visible = inView && !covered && !hidden;
  const [seen, setSeen] = useState(hasPlayed);
  const attempted = useRef(seen);
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [line, setLine] = useState('');
  const [wide, setWide] = useState(false);
  const [failed, setFailed] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [ready, setReady] = useState(false);
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const loadScene = useInView(host, { once: true, margin: '120px' });

  useEffect(() => {
    const video = media.current!;
    const track = video.querySelector('track')!.track;
    const visibility = () => setHidden(document.hidden);
    function sync() {
      setLine((track.activeCues?.[0] as VTTCue | undefined)?.text ?? '');
    }
    track.mode = 'hidden';
    track.addEventListener('cuechange', sync);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      video.pause();
      track.removeEventListener('cuechange', sync);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  // The native player stays mounted so a lost context never restarts the clip.
  useEffect(() => {
    if (!loadScene || reduced || saveData) return;
    const surface = canvas.current!;
    const video = media.current!;
    const gl = surface.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
    if (!gl) return;
    let stopped = false;
    function cleanup() {
      stopped = true;
      surface.removeEventListener('webglcontextlost', cleanup);
      scene.current?.dispose();
      scene.current = null;
      surface.hidden = true;
      setReady(false);
    }
    surface.addEventListener('webglcontextlost', cleanup);
    import('./introScene').then(({ mountIntro }) => {
      if (stopped) return;
      scene.current = mountIntro(surface, gl, video);
      setReady(true);
    }).catch(cleanup);
    return cleanup;
  }, [loadScene, reduced, saveData]);

  useEffect(() => {
    scene.current?.update(visible, enabled, wide);
  }, [ready, visible, enabled, wide]);

  useEffect(() => {
    if (!visible || !enabled) media.current!.pause();
    if (!visible || attempted.current) return;
    attempted.current = true;
    if (!enabled || saveData) return;
    const video = media.current!;
    video.muted = true;
    // Autoplay can be blocked. Keep the poster and explicit play button.
    video.play().catch(() => {});
  }, [visible, enabled, saveData]);

  function playback() {
    const video = media.current!;
    attempted.current = true;
    if (!video.paused) {
      video.pause();
      return;
    }
    if (!active) {
      video.muted = false;
      setMuted(false);
      video.currentTime = 0;
    }
    video.play().catch(error => {
      if (error.name !== 'AbortError') setFailed(true);
    });
  }
  function started() {
    setActive(true);
    setPlaying(true);
    setSeen(true);
    try { sessionStorage.setItem(seenKey, '1'); } catch { /* Private browsing */ }
  }
  function finish() {
    if (playButton.current?.parentElement?.contains(document.activeElement)) {
      playButton.current.focus({ preventScroll: true });
    }
    setActive(false);
    setPlaying(false);
    setWide(false);
    setLine('');
  }
  const playLabel = active ? (playing ? 'Pause intro' : 'Resume intro') : seen ? 'Replay intro' : 'Play intro';
  const framing = wide ? 'Show portrait' : 'Show full video';
  const duration = media.current?.duration || 10;
  return (
    <div className="intro-stage" role="group" aria-label="Video introduction" ref={host}
      data-wide={wide} data-active={active}>
      <video ref={media} className="intro-source" playsInline muted={muted} preload="none"
        poster="/intro/welcome.webp" src={movie} aria-label="Ranjith welcomes you to his portfolio"
        onPlaying={started} onPause={() => setPlaying(false)} onEnded={finish}
        onTimeUpdate={event => setSeconds(event.currentTarget.currentTime)}
        onError={() => { finish(); setFailed(true); }}>
        <track kind="captions" srcLang="en" label="English" src="/intro/welcome.vtt" />
      </video>
      <canvas ref={canvas} aria-hidden="true" hidden />
      {active && captions && line && <span className="intro-captions">{line}</span>}
      {failed ? <a className="intro-controls" href={movie}>Open intro video</a> : (
        <div className="intro-controls">
          <button ref={playButton} className="intro-play" aria-label={playLabel} title={playLabel} onClick={playback}>
            {playing ? <Pause size={18} fill="currentColor" /> :
              !active && seen ? <RotateCcw size={19} /> : <Play size={18} fill="currentColor" />}
            {!active && playLabel}
          </button>
          {!active && <span className="intro-duration">0:10</span>}
          {active && <>
            <button className="intro-audio" onClick={() => {
              media.current!.muted = !muted;
              setMuted(!muted);
            }}>
              {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
              {muted ? 'Unmute' : 'Mute'}
            </button>
            <button aria-label="Captions" aria-pressed={captions} title="Captions"
              onClick={() => setCaptions(!captions)}><Captions size={21} /></button>
            <button aria-label={framing} title={framing} onClick={() => setWide(!wide)}>
              {wide ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            </button>
            <input aria-label="Intro position" type="range" min="0" max={duration} step="0.1"
              style={{ '--played': (100 * seconds / duration) + '%' } as CSSProperties}
              value={seconds} aria-valuetext={Math.floor(seconds) + ' seconds of 10'}
              onChange={event => {
                const next = event.currentTarget.valueAsNumber;
                setSeconds(next);
                media.current!.currentTime = next;
              }} />
          </>}
        </div>
      )}
      {!reduced && <button type="button" className="motion-toggle" onClick={toggle}
        aria-label={enabled ? 'Pause animations' : 'Play animations'}
        title={enabled ? 'Pause animations' : 'Play animations'}>
        {enabled ? <Pause size={16} /> : <Play size={16} />}
      </button>}
    </div>
  );
}
