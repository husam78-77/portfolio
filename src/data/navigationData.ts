export interface ActiveBoardSquare {
  id: string;
  isEmpty?: false;
  label: string;
  sublabel: string;
  path: string;
  glyph: string;
  pieceName: string;
  coordinate: string;
  tone: 'dark' | 'light';
  isCenter?: boolean;
}

export interface EmptyBoardSquare {
  id: string;
  isEmpty: true;
  tone: 'dark' | 'light';
}

export type BoardSquare = ActiveBoardSquare | EmptyBoardSquare;

/**
 * The Royal Board — 3×3 Chessboard Navigation (Royal Purple Edition)
 * Preserves original positions of all remaining 7 pages.
 * Former Education (e5) and Qualities (d3) squares remain intentionally empty.
 */
export const ROYAL_BOARD_SQUARES: BoardSquare[] = [
  {
    id: 'about',
    label: 'About',
    sublabel: 'Profile',
    path: '/about',
    glyph: '♔\uFE0E',
    pieceName: 'King',
    coordinate: 'd5',
    tone: 'dark',
  },
  {
    id: 'empty-e5',
    isEmpty: true,
    tone: 'light',
  },
  {
    id: 'projects',
    label: 'Projects',
    sublabel: 'Engineering',
    path: '/projects',
    glyph: '♖\uFE0E',
    pieceName: 'Rook',
    coordinate: 'f5',
    tone: 'dark',
  },
  {
    id: 'skills',
    label: 'Skills',
    sublabel: 'Stack',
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
    id: 'empty-d3',
    isEmpty: true,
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
    sublabel: 'Connect',
    path: '/contact',
    glyph: '♗\uFE0E',
    pieceName: 'Bishop',
    coordinate: 'f3',
    tone: 'dark',
  },
];

export const NAVIGABLE_SQUARES: ActiveBoardSquare[] = ROYAL_BOARD_SQUARES.filter(
  (square): square is ActiveBoardSquare => !square.isEmpty
);

export const BOARD_RANKS = ['5', '4', '3'];
export const BOARD_FILES = ['d', 'e', 'f'];

export function getSquareForPath(pathname: string): ActiveBoardSquare {
  if (pathname.startsWith('/projects')) {
    return NAVIGABLE_SQUARES.find((s) => s.id === 'projects')!;
  }
  return (
    NAVIGABLE_SQUARES.find((s) => s.path === pathname) ??
    NAVIGABLE_SQUARES.find((s) => s.id === 'home')!
  );
}
