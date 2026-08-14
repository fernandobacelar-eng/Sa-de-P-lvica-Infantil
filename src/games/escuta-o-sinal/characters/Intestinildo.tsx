import React from 'react';
import Svg, { Ellipse, G, Path, Rect } from 'react-native-svg';

import { colors } from '../../../theme/colors';
import { CoilChain, Face } from './shapes';

interface Props {
  size?: number;
  dimmed?: boolean;
}

const coilPoints = [
  { x: 40, y: 78, r: 15 },
  { x: 52, y: 56, r: 15 },
  { x: 70, y: 40, r: 15 },
  { x: 92, y: 30, r: 15 },
  { x: 116, y: 26, r: 15 },
  { x: 140, y: 30, r: 15 },
  { x: 162, y: 40, r: 15 },
  { x: 180, y: 56, r: 15 },
  { x: 192, y: 78, r: 15 },
];

const sideCoilLeft = [
  { x: 34, y: 100, r: 14 },
  { x: 30, y: 124, r: 14 },
  { x: 30, y: 148, r: 13 },
];

const sideCoilRight = [
  { x: 198, y: 100, r: 14 },
  { x: 202, y: 124, r: 14 },
  { x: 202, y: 148, r: 13 },
];

export function Intestinildo({ size = 140, dimmed = false }: Props) {
  const opacity = dimmed ? 0.45 : 1;

  return (
    <Svg width={size} height={size * (260 / 220)} viewBox="0 0 220 260" opacity={opacity}>
      <G>
        {/* legs */}
        <Path d="M92 218 C90 234 88 244 86 252" stroke={colors.outline} strokeWidth={16} strokeLinecap="round" fill="none" />
        <Path d="M128 218 C130 234 132 244 134 252" stroke={colors.outline} strokeWidth={16} strokeLinecap="round" fill="none" />
        <Path d="M92 218 C90 234 88 244 86 252" stroke={colors.coral} strokeWidth={11} strokeLinecap="round" fill="none" />
        <Path d="M128 218 C130 234 132 244 134 252" stroke={colors.coral} strokeWidth={11} strokeLinecap="round" fill="none" />

        {/* coiled arm (left) — the intestine keeps going */}
        <CoilChain
          points={[
            { x: 58, y: 165, r: 15 },
            { x: 48, y: 185, r: 14 },
            { x: 56, y: 204, r: 13 },
            { x: 72, y: 214, r: 12 },
          ]}
        />

        {/* side coils framing the body */}
        <CoilChain points={sideCoilLeft} />
        <CoilChain points={sideCoilRight} />
        <CoilChain points={coilPoints} />

        {/* body */}
        <Rect x={58} y={78} width={104} height={116} rx={40} fill={colors.coral} stroke={colors.outline} strokeWidth={6} />
        <Ellipse cx={84} cy={110} rx={14} ry={20} fill={colors.coralLight} opacity={0.5} />

        <Face cx={110} cy={140} eyeGap={22} smileDrop={14} smileWidth={20} blushGap={36} />

        {/* straight arm (right) */}
        <Path d="M160 165 C176 172 188 184 194 200" stroke={colors.outline} strokeWidth={17} strokeLinecap="round" fill="none" />
        <Path d="M160 165 C176 172 188 184 194 200" stroke={colors.coral} strokeWidth={12} strokeLinecap="round" fill="none" />
        <Ellipse cx={196} cy={204} rx={10} ry={9} fill={colors.coral} stroke={colors.outline} strokeWidth={5} />

        {/* shorts */}
        <Path
          d="M64 178 L156 178 L156 200 C156 208 148 214 138 214 L110 214 L110 200 L82 214 C72 214 64 208 64 200 Z"
          fill={colors.blue}
          stroke={colors.outline}
          strokeWidth={5}
        />

        {/* cap */}
        <Path
          d="M60 66 C60 30 82 6 112 6 C142 6 164 30 164 66 Z"
          fill={colors.blue}
          stroke={colors.outline}
          strokeWidth={6}
        />
        <Path
          d="M112 6 C108 6 104 22 104 40 L120 40 C120 22 116 6 112 6 Z"
          fill={colors.blueDark}
          opacity={0.5}
        />
        <Ellipse cx={112} cy={66} rx={58} ry={13} fill={colors.blueDark} stroke={colors.outline} strokeWidth={5} />
        <Ellipse cx={40} cy={68} rx={20} ry={8} fill={colors.blueDark} stroke={colors.outline} strokeWidth={5} />
      </G>
    </Svg>
  );
}
