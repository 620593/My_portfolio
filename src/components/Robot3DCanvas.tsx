import { useSiteMotion } from './Motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function Robot3DCanvas() {
  const container = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof import('./robotScene').mountScene> | null>(null);
  const { enabled, reduced, toggle } = useSiteMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready) scene.current?.pause(!enabled);
  }, [ready, enabled]);

  useEffect(() => {
    if (reduced || !container.current) return;
    const host = container.current;
    const canvas = document.createElement('canvas');
    let cancelled = false;
    let context: WebGL2RenderingContext | null = null;
    function stop() {
      cancelled = true;
      canvas.removeEventListener('webglcontextlost', stop);
      scene.current?.dispose();
      scene.current = null;
      if (context && !context.isContextLost()) context.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
      setReady(false);
    }
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || cancelled) return;
      observer.disconnect();
      if (!window.WebGL2RenderingContext) return;
      try {
        context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
        if (!context) return;
        canvas.addEventListener('webglcontextlost', stop);
        const { mountScene } = await import('./robotScene');
        if (cancelled) return;
        host.appendChild(canvas);
        scene.current = mountScene(canvas, context, () => setReady(true));
      } catch {
        // Keep the prerendered frame if the module or graphics context is unavailable.
        stop();
      }
    }, { rootMargin: '120px' });
    observer.observe(host);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [reduced]);

  return (
    <div className="robot-stage">
      <div className="robot-art" aria-hidden="true" ref={container}>
        <img hidden={ready && !reduced} src="/robot.webp" alt="" width="900" height="1080" />
      </div>
      {!reduced && (
        <button type="button" className="motion-toggle" onClick={toggle}
          aria-label={enabled ? 'Pause animations' : 'Play animations'}
          title={enabled ? 'Pause animations' : 'Play animations'}>
          {enabled ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </div>
  );
}
