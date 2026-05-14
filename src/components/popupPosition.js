const VIEWPORT_PADDING = 8;

export function getAnchoredPopupPosition(
  anchor,
  { width, height, gap = VIEWPORT_PADDING }
) {
  const rect = anchor.getBoundingClientRect();
  const maxLeft = Math.max(
    VIEWPORT_PADDING,
    window.innerWidth - width - VIEWPORT_PADDING
  );

  const left = Math.min(
    Math.max(VIEWPORT_PADDING, rect.right - width),
    maxLeft
  );

  const opensDown =
    rect.bottom + gap + height <= window.innerHeight - VIEWPORT_PADDING;

  const top = opensDown
    ? rect.bottom + gap
    : Math.max(VIEWPORT_PADDING, rect.top - height - gap);

  return { left, top };
}
