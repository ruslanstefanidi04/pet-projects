"use client";

import type { TrackCopy } from "@/shared/track-pack";
import { TrackBoard } from "@/widgets/track/track-board";

export function TrackScreen({ slug, copy }: { slug: string; copy: TrackCopy }) {
  return <TrackBoard slug={slug} copy={copy} />;
}
