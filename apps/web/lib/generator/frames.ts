import type { QrContentType, UseFrameShape } from '@qrevermore/qr';
import { useEffect, useSyncExternalStore } from 'react';

import type { Design } from './design.ts';
import type * as Shapes from './frameShapes.ts';

/**
 * The frames made for one use load when a design needs them (`frameShapes.ts`). Until then, a
 * rectangle takes their place, in the preview as in the files.
 */
export type FrameModule = typeof Shapes;

let loaded: FrameModule | null = null;
const listeners = new Set<() => void>();

export async function loadFrames(): Promise<FrameModule> {
  const shapes = await import('./frameShapes.ts');
  if (!loaded) {
    loaded = shapes;
    for (const listener of listeners) listener();
  }
  return shapes;
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const shapeOf = (design: Design): UseFrameShape | null => {
  const shape = design.frame?.shape;
  return shape && shape !== 'round' ? shape : null;
};

export const needsFrames = (design: Design) => shapeOf(design) !== null;

/** The frames' module once it is there; loads it when `wanted`. */
export function useFrames(wanted: boolean): FrameModule | null {
  useEffect(() => {
    // Offline before the first use: the rectangle stays.
    if (wanted && !loaded) loadFrames().catch(() => {});
  }, [wanted]);
  return useSyncExternalStore(
    subscribe,
    () => loaded,
    () => null,
  );
}

/**
 * The design as it can be drawn for this content. The Trust frame gets the link's real domain, and
 * becomes a plain rectangle, without its claim, for anything but a direct link.
 */
export function shownDesign(
  design: Design,
  code: { type: QrContentType; payload: string } | null,
  frames: FrameModule | null,
): Design {
  const shape = shapeOf(design);
  if (!shape || !design.frame) return design;
  const { shape: _shape, ...plain } = design.frame;
  if (shape !== 'trust') return frames ? design : { ...design, frame: plain };
  const domain = frames && code?.type === 'url' ? frames.directDomain(code.payload) : null;
  return {
    ...design,
    frame: domain ? { ...design.frame, domain } : { text: '', color: plain.color },
  };
}
