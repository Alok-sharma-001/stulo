import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface StuloWordmarkProps {
  width?: number;
  height?: number;
  color?: string;
}

/** Smooth vector brush-script Stulo wordmark with zero external font dependencies. */
export function StuloWordmark({
  width = 168,
  height = 58,
  color = '#FFFFFF',
}: StuloWordmarkProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 212 74" fill="none">
      {/* Flowing script S */}
      <Path
        d="M52 21 C54 13 42 10 32 14 C22 18 20 27 29 33 C39 39 50 42 46 52 C42 60 24 61 17 53 C14 49 16 44 21 44"
        stroke={color}
        strokeWidth={6.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* t stem + curve */}
      <Path
        d="M72 15 C68 31 64 44 64 52 C64 58 70 59 76 53"
        stroke={color}
        strokeWidth={5.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* t crossbar */}
      <Path
        d="M57 31 C65 29 74 28 82 28"
        stroke={color}
        strokeWidth={5.2}
        strokeLinecap="round"
      />
      {/* u */}
      <Path
        d="M84 34 C81 44 80 54 87 56 C93 58 99 49 103 34 C101 44 100 54 106 56 C110 57 114 54 117 49"
        stroke={color}
        strokeWidth={5.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* l loop */}
      <Path
        d="M117 49 C125 38 135 23 132 14 C130 9 124 12 122 21 C119 34 118 49 124 55 C129 59 135 55 139 48"
        stroke={color}
        strokeWidth={5.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* o with exit loop */}
      <Path
        d="M158 35 C148 33 139 40 139 49 C139 56 146 59 154 56 C162 53 167 43 162 36 C158 32 152 36 155 41 C158 45 166 44 173 40"
        stroke={color}
        strokeWidth={5.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Crisp 4-color Google "G" mark. */
export function GoogleMark({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.47H12v4.68h6.46a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.58-5.15 3.58-8.84z"
      />
      <Path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3.01c-1.07.72-2.45 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24z"
      />
      <Path
        fill="#FBBC05"
        d="M5.25 14.26A7.2 7.2 0 0 1 4.87 12c0-.78.14-1.54.38-2.26v-3.1H1.25A12 12 0 0 0 0 12c0 1.94.46 3.77 1.25 5.36l4-3.1z"
      />
      <Path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.25 6.64l4 3.1C6.2 6.89 8.86 4.77 12 4.77z"
      />
    </Svg>
  );
}
