import { Platform, useWindowDimensions } from 'react-native';

export const WEB_MAX_SHELL_WIDTH = 520;

export interface ResponsiveLayout {
  width: number;
  height: number;
  contentWidth: number;
  isCompact: boolean;
  isNarrow: boolean;
  isTablet: boolean;
  isWebDesktop: boolean;
  hPad: number;
  twoColCardWidth: number;
  threeColCardWidth: number;
  ticketSnapWidth: number;
}

/**
 * Shared dynamic viewport hook that adapts spacing, card grids, and snap widths
 * across compact (320px-360px), standard (375px-430px), tablet, and web shells.
 */
export function useResponsiveLayout(): ResponsiveLayout {
  const { width, height } = useWindowDimensions();
  const isWebDesktop = Platform.OS === 'web' && width > 560;
  const contentWidth = isWebDesktop ? Math.min(width, WEB_MAX_SHELL_WIDTH) : width;
  const isCompact = contentWidth < 365;
  const isNarrow = contentWidth < 340;
  const isTablet = Platform.OS !== 'web' && width >= 600;
  const hPad = isCompact ? 16 : 20;

  const twoColGap = isCompact ? 10 : 12;
  const twoColCols = isTablet ? 3 : 2;
  const twoColCardWidth = Math.floor(
    (contentWidth - hPad * 2 - twoColGap * (twoColCols - 1)) / twoColCols
  );

  const threeColGap = isCompact ? 8 : 10;
  const threeColCardWidth = Math.floor(
    (contentWidth - hPad * 2 - threeColGap * 2) / 3
  );

  const ticketSnapWidth = Math.min(320, Math.round(contentWidth - hPad * 2 - 24));

  return {
    width,
    height,
    contentWidth,
    isCompact,
    isNarrow,
    isTablet,
    isWebDesktop,
    hPad,
    twoColCardWidth,
    threeColCardWidth,
    ticketSnapWidth,
  };
}
