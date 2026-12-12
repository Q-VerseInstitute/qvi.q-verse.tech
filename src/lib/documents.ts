import { getCollection } from 'astro:content';
import type { DocumentMeta } from '@lib/types';

export async function getDocuments(): Promise<DocumentMeta[]> {
  const docs = await getCollection('documents');
  return docs.map((d) => ({
    id: d.id,
    title: d.data.title,
    summary: d.data.summary,
    body: d.body ?? '',
    category: d.data.category,
    author: d.data.author,
    authorPosition: d.data.authorPosition,
    department: d.data.department,
    created: d.data.created,
    modified: d.data.modified,
    classification: d.data.classification,
    status: d.data.status,
    layer: d.data.layer,
    experiment: d.data.experiment,
    tags: d.data.tags,
    version: d.data.version,
  }));
}
