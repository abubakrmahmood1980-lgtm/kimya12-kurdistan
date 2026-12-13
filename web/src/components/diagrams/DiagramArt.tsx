import React from 'react';
import { DiagramArtCh1_3 } from './DiagramArtCh1_3';
import { DiagramArtCh4_10 } from './DiagramArtCh4_10';

const CH1_3_IDS = new Set([
  'diag-1-1',
  'diag-1-2',
  'diag-1-3',
  'diag-2-1',
  'diag-2-2',
  'diag-3-1',
  'diag-3-2',
  'diag-3-3',
]);

export const DiagramArt: React.FC<{ id?: string; diagramId?: string }> = ({ id, diagramId }) => {
  const resolvedId = id ?? diagramId ?? 'diag-1-1';
  if (CH1_3_IDS.has(resolvedId)) {
    return <DiagramArtCh1_3 id={resolvedId} />;
  }
  return <DiagramArtCh4_10 id={resolvedId} />;
};
