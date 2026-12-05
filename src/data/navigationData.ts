export interface ActiveBoardSquare {
  id: string;
  label: string;
  sublabel: string;
  path: string;
  hash?: string;
  glyph: string;
  pieceName: string;
  coordinate: string;
  tone: 'dark' | 'light';
  isCenter?: boolean;
}

/**
 * The Royal Board — Complete 3×3 Chessboard Navigation (9 Purposeful Squares)
 * Every square maps to a real destination with zero unexplained empty spaces:
 *   d5 About       | e5 CV          | f5 Projects
 *   d4 Skills      | e4 Home (Queen)| f4 Experience
 *   d3 Qualities   | e3 Achievements| f3 Contact
 */
export const ROYAL_BOARD_SQUARES: ActiveBoardSquare[] = [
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
    id: 'cv',
    label: 'CV',
    sublabel: 'Resume · PDF',
    path: '/cv',
    glyph: '♘\uFE0E',
    pieceName: 'Knight',
    coordinate: 'e5',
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
    id: 'qualities',
    label: 'Qualities',
    sublabel: 'Strengths',
    path: '/about',
    hash: '#personal-qualities',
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
    sublabel: 'Connect',
    path: '/contact',
    glyph: '♗\uFE0E',
    pieceName: 'Bishop',
    coordinate: 'f3',
    tone: 'dark',
  },
];

export const NAVIGABLE_SQUARES: ActiveBoardSquare[] = ROYAL_BOARD_SQUARES;

/** Primary top-level pages shown in the desktop header bar and footer sitemap. */
export const PRIMARY_NAV_LINKS: ActiveBoardSquare[] = ROYAL_BOARD_SQUARES.filter(
  (square) =>
    square.id !== 'home' && square.id !== 'qualities'
);

export const BOARD_RANKS = ['5', '4', '3'];
export const BOARD_FILES = ['d', 'e', 'f'];

export function getSquareForPath(
  pathname: string,
  hash = ''
): ActiveBoardSquare {
  if (pathname.startsWith('/projects')) {
    return ROYAL_BOARD_SQUARES.find((s) => s.id === 'projects')!;
  }
  if (pathname === '/about' && hash === '#personal-qualities') {
    return ROYAL_BOARD_SQUARES.find((s) => s.id === 'qualities')!;
  }
  return (
    ROYAL_BOARD_SQUARES.find((s) => s.path === pathname && !s.hash) ??
    ROYAL_BOARD_SQUARES.find((s) => s.id === 'home')!
  );
}
