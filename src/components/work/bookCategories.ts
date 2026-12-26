import { PROJECTS, type BiText, type ProjectItem } from '../../data/projects';

export interface BookCategoryChapter {
  id: ProjectItem['category'];
  label: BiText;
  accent: string;
  chapterNum: string;
  projects: ProjectItem[];
  firstSpreadIndex: number;
}

export interface BookSpread {
  id: string;
  categoryId: ProjectItem['category'];
  label: BiText;
  accent: string;
  chapterNum: string;
  /** Always 1 or 2 projects rendered as left & right pages */
  projects: ProjectItem[];
  /** Absolute 1-based page number of the left page */
  leftPageNumber: number;
  /** Whether this spread is a continuation inside the same category */
  partIndex: number;
  partCount: number;
}

const CATEGORY_ORDER: {
  id: ProjectItem['category'];
  label: BiText;
  accent: string;
  chapterNum: string;
}[] = [
  {
    id: 'ecommerce',
    label: { en: 'E-commerce', km: 'E-commerce', cn: '电商零售' },
    accent: '#a1e149',
    chapterNum: '01',
  },
  {
    id: 'food',
    label: { en: 'Food & Cafe', km: 'Food & Cafe', cn: '餐饮咖啡' },
    accent: '#26cf8c',
    chapterNum: '02',
  },
  {
    id: 'studio',
    label: { en: 'Studio / Media', km: 'Studio / Media', cn: '工作室 / 媒体' },
    accent: '#0cc0ed',
    chapterNum: '03',
  },
  {
    id: 'portfolio',
    label: { en: 'Portfolio & Creator', km: 'Portfolio & Creator', cn: '作品集与创作者' },
    accent: '#a1e149',
    chapterNum: '04',
  },
];

// Build 2-project spreads per category so NO project is ever dropped when a category has 3+ builds!
export const BOOK_SPREADS: BookSpread[] = [];
export const BOOK_CHAPTERS: BookCategoryChapter[] = [];

let runningPage = 1;
for (const cat of CATEGORY_ORDER) {
  const catProjects = PROJECTS.filter((p) => p.category === cat.id);
  if (catProjects.length === 0) continue;

  const firstSpreadIndex = BOOK_SPREADS.length;
  const partCount = Math.ceil(catProjects.length / 2);

  for (let i = 0; i < catProjects.length; i += 2) {
    const slice = catProjects.slice(i, i + 2);
    const partIndex = Math.floor(i / 2);
    BOOK_SPREADS.push({
      id: partCount > 1 ? `${cat.id}-${partIndex + 1}` : cat.id,
      categoryId: cat.id,
      label: cat.label,
      accent: cat.accent,
      chapterNum: cat.chapterNum,
      projects: slice,
      leftPageNumber: runningPage,
      partIndex,
      partCount,
    });
    runningPage += slice.length;
  }

  BOOK_CHAPTERS.push({
    ...cat,
    projects: catProjects,
    firstSpreadIndex,
  });
}

export interface BookMobilePage {
  project: ProjectItem;
  categoryId: ProjectItem['category'];
  categoryLabel: BiText;
  chapterNum: string;
  chapterIndex: number;
  pageNumber: number;
  spreadIndex: number;
}

export const BOOK_PAGES: BookMobilePage[] = (() => {
  const pages: BookMobilePage[] = [];
  BOOK_CHAPTERS.forEach((chapter, chapterIndex) => {
    chapter.projects.forEach((project, projectIdx) => {
      const spreadIndex = chapter.firstSpreadIndex + Math.floor(projectIdx / 2);
      pages.push({
        project,
        categoryId: chapter.id,
        categoryLabel: chapter.label,
        chapterNum: chapter.chapterNum,
        chapterIndex,
        pageNumber: pages.length + 1,
        spreadIndex,
      });
    });
  });
  return pages;
})();
