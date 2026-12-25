import { PROJECTS, type BiText, type ProjectItem } from '../../data/projects';

export interface BookCategorySpread {
  id: ProjectItem['category'];
  label: BiText;
  accent: string;
  chapterNum: string;
  projects: ProjectItem[];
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

export const BOOK_SPREADS: BookCategorySpread[] = CATEGORY_ORDER.map((cat) => ({
  ...cat,
  projects: PROJECTS.filter((p) => p.category === cat.id),
})).filter((spread) => spread.projects.length > 0);

export interface BookMobilePage {
  project: ProjectItem;
  categoryLabel: BiText;
  chapterNum: string;
  pageNumber: number;
  spreadIndex: number;
}

export const BOOK_PAGES: BookMobilePage[] = (() => {
  const pages: BookMobilePage[] = [];
  BOOK_SPREADS.forEach((spread, spreadIndex) => {
    spread.projects.forEach((project) => {
      pages.push({
        project,
        categoryLabel: spread.label,
        chapterNum: spread.chapterNum,
        pageNumber: pages.length + 1,
        spreadIndex,
      });
    });
  });
  return pages;
})();
