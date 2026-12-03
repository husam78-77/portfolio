export interface BoardSquare {
  id: string;
  label: string;
  sublabel: string;
  path: string;
  glyph: string;
  pieceName: string;
  coordinate: string;
  tone: 'dark' | 'light';
  isCenter?: boolean;
}

/**
 * The Royal Board — 3×3 Chessboard Navigation
 * Ordered row by row (ranks 5, 4, 3; files d, e, f).
 * Center square (e4) is the Queen (♕), representing Home.
 */
export const ROYAL_BOARD_SQUARES: BoardSquare[] = [
  {
    id: 'about',
    label: 'About',
    sublabel: 'Identity',
    path: '/about',
    glyph: '♔\uFE0E',
    pieceName: 'King',
    coordinate: 'd5',
    tone: 'dark',
  },
  {
    id: 'education',
    label: 'Education',
    sublabel: 'Scholarship',
    path: '/education',
    glyph: '♝\uFE0E',
    pieceName: 'Bishop',
    coordinate: 'e5',
    tone: 'light',
  },
  {
    id: 'projects',
    label: 'Projects',
    sublabel: 'Architecture',
    path: '/projects',
    glyph: '♖\uFE0E',
    pieceName: 'Rook',
    coordinate: 'f5',
    tone: 'dark',
  },
  {
    id: 'skills',
    label: 'Skills',
    sublabel: 'Craft',
    path: '/skills',
    glyph: '♞\uFE0E',
    pieceName: 'Knight',
    coordinate: 'd4',
    tone: 'light',
  },
  {
    id: 'home',
    label: 'Home',
    sublabel: 'The Queen',
    path: '/',
    glyph: '♕\uFE0E',
    pieceName: 'Queen',
    coordinate: 'e4',
    tone: 'dark',
    isCenter: true,
  },
  {
    id: 'experience',
    label: 'Experience',
    sublabel: 'Practice',
    path: '/experience',
    glyph: '♜\uFE0E',
    pieceName: 'Rook',
    coordinate: 'f4',
    tone: 'light',
  },
  {
    id: 'qualities',
    label: 'Qualities',
    sublabel: 'Character',
    path: '/qualities',
    glyph: '♙\uFE0E',
    pieceName: 'Pawn',
    coordinate: 'd3',
    tone: 'dark',
  },
  {
    id: 'achievements',
    label: 'Achievements',
    sublabel: 'Honors',
    path: '/achievements',
    glyph: '♚\uFE0E',
    pieceName: 'King',
    coordinate: 'e3',
    tone: 'light',
  },
  {
    id: 'contact',
    label: 'Contact',
    sublabel: 'Dialogue',
    path: '/contact',
    glyph: '♗\uFE0E',
    pieceName: 'Bishop',
    coordinate: 'f3',
    tone: 'dark',
  },
];

export const BOARD_RANKS = ['5', '4', '3'];
export const BOARD_FILES = ['d', 'e', 'f'];

export function getSquareForPath(pathname: string): BoardSquare {
  if (pathname.startsWith('/projects')) {
    return ROYAL_BOARD_SQUARES.find((s) => s.id === 'projects')!;
  }
  return (
    ROYAL_BOARD_SQUARES.find((s) => s.path === pathname) ??
    ROYAL_BOARD_SQUARES.find((s) => s.id === 'home')!
  );
}
