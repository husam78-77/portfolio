/**
 * Layered Atmospheric Background — Portfolio V2
 * Combines charcoal base, subtle muted sage radial ambient lighting,
 * oversized low-opacity chessboard geometry, subtle gridlines, and film grain.
 */
export function AtmosphericBackdrop() {
  return (
    <div className="atmosphere-root" aria-hidden="true">
      <div className="atmosphere-glow" />
      <div className="atmosphere-board-layer" />
      <div className="atmosphere-hairlines" />
      <div className="atmosphere-grain" />
      <div className="atmosphere-vignette" />
    </div>
  );
}
