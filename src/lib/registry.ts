import { PERSONNEL } from '@data/personnel';
import { LAYERS } from '@data/layers';
import { EXPERIMENTS } from '@data/experiments';
import { getDocuments } from '@lib/documents';

export function personName(id: string): string {
  return PERSONNEL.find((p) => p.id === id)?.name ?? id;
}

export function personById(id: string) {
  return PERSONNEL.find((p) => p.id === id);
}

export function layerName(id: string): string {
  return LAYERS.find((l) => l.id === id)?.name ?? id;
}

export function layerById(id: string) {
  return LAYERS.find((l) => l.id === id);
}

export function experimentTitle(id: string): string {
  return EXPERIMENTS.find((e) => e.id === id)?.title ?? id;
}

export function experimentById(id: string) {
  return EXPERIMENTS.find((e) => e.id === id);
}

export async function documentTitle(id: string): Promise<string> {
  const docs = await getDocuments();
  return docs.find((d) => d.id === id)?.title ?? id;
}
