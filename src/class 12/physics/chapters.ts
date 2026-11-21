import { TopicContent } from "@/types/content";

export interface TopicItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
  loader?: () => Promise<TopicContent> | TopicContent;
}

export interface ChapterItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
  topics: TopicItem[];
}

export const physicsChapters: ChapterItem[] = [];

export default physicsChapters;
