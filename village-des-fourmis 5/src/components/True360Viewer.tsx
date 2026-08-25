import { useEffect, useRef } from 'react'

interface True360ViewerProps {
  src: string
}

/**
 * Renders a real equirectangular 360° panorama using @photo-sphere-viewer/core.
 * This activates automatically the moment `panorama360Src` in
 * `src/data/content.ts` is set to a real 2:1 equirectangular image —
 * no other code changes are required. The dependency is already listed
 * in package.json (@photo-sphere-viewer/core) and lazy-loaded here so
 * it never bloats the bundle while the slider fallback is in use.
 */
export default function True360Viewer({ src }: True360ViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let viewer: { destroy: () => void } | null = null
    let cancelled = false

    async function mount() {
      if (!containerRef.current) return
      try {
        // Dynamic import keeps this dependency out of the main bundle
        // until a real 360 image is actually configured.
        const { Viewer } = await import('@photo-sphere-viewer/core')
        // @ts-expect-error - CSS side-effect import, no types needed
        await import('@photo-sphere-viewer/core/index.css')
        if (cancelled || !containerRef.current) return

        viewer = new Viewer({
          container: containerRef.current,
          panorama: src,
          navbar: false,
          touchmoveTwoFingers: false,
          mousewheelCtrlKey: false,
          defaultZoomLvl: 30,
          minFov: 30,
          maxFov: 90,
        })
      } catch (err) {
        console.error('360 viewer failed to load, falling back is recommended', err)
      }
    }

    mount()
    return () => {
      cancelled = true
      viewer?.destroy()
    }
  }, [src])

  return <div ref={containerRef} className="absolute inset-0 h-full w-full" />
}
