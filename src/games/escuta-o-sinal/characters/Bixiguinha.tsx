import React from 'react';
import Svg, { Ellipse, G, Path } from 'react-native-svg';

import { colors } from '../../../theme/colors';
import { Face } from './shapes';

interface Props {
  size?: number;
  waving?: boolean;
  dimmed?: boolean;
}

export function Bixiguinha({ size = 140, waving = true, dimmed = false }: Props) {
  const opacity = dimmed ? 0.45 : 1;

  return (
    <Svg width={size} height={size * (260 / 220)} viewBox="0 0 220 260" opacity={opacity}>
      <G>
        {/* legs */}
        <Path
          d="M92 210 C90 228 88 240 86 250"
          stroke={colors.outline}
          strokeWidth={16}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M128 210 C130 228 132 240 134 250"
          stroke={colors.outline}
          strokeWidth={16}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M92 210 C90 228 88 240 86 250"
          stroke={colors.coral}
          strokeWidth={11}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M128 210 C130 228 132 240 134 250"
          stroke={colors.coral}
          strokeWidth={11}
          strokeLinecap="round"
          fill="none"
        />

        {/* arm down (left) */}
        <Path
          d="M58 150 C40 165 32 185 34 205"
          stroke={colors.outline}
          strokeWidth={17}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M58 150 C40 165 32 185 34 205"
          stroke={colors.coral}
          strokeWidth={12}
          strokeLinecap="round"
          fill="none"
        />

        {/* ears / ureters */}
        <Path
          d="M92 68 C78 42 68 18 78 4 C86 -6 98 4 98 22 C98 40 96 56 94 70 Z"
          fill={colors.coral}
          stroke={colors.outline}
          strokeWidth={5}
        />
        <Path
          d="M128 68 C142 42 152 18 142 4 C134 -6 122 4 122 22 C122 40 124 56 126 70 Z"
          fill={colors.coral}
          stroke={colors.outline}
          strokeWidth={5}
        />

        {/* body */}
        <Path
          d="M110 55
             C74 55 46 84 40 126
             C33 176 58 232 110 232
             C162 232 187 176 180 126
             C174 84 146 55 110 55 Z"
          fill={colors.coral}
          stroke={colors.outline}
          strokeWidth={6}
        />

        {/* belly highlight */}
        <Ellipse cx={82} cy={110} rx={16} ry={24} fill={colors.coralLight} opacity={0.55} />

        {/* bow */}
        <Path
          d="M110 40 L90 26 C84 22 84 14 92 14 C102 14 108 26 110 34 Z"
          fill={colors.yellow}
          stroke={colors.outline}
          strokeWidth={4}
        />
        <Path
          d="M110 40 L130 26 C136 22 136 14 128 14 C118 14 112 26 110 34 Z"
          fill={colors.yellow}
          stroke={colors.outline}
          strokeWidth={4}
        />
        <Ellipse cx={110} cy={32} rx={7} ry={7} fill={colors.yellowDark} stroke={colors.outline} strokeWidth={3} />

        <Face cx={110} cy={128} eyeGap={24} smileDrop={16} smileWidth={22} blushGap={40} />

        {/* arm up (right, waving) */}
        <Path
          d={
            waving
              ? 'M164 140 C182 122 196 100 200 82'
              : 'M164 150 C184 158 196 172 200 190'
          }
          stroke={colors.outline}
          strokeWidth={17}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d={
            waving
              ? 'M164 140 C182 122 196 100 200 82'
              : 'M164 150 C184 158 196 172 200 190'
          }
          stroke={colors.coral}
          strokeWidth={12}
          strokeLinecap="round"
          fill="none"
        />
        <Ellipse
          cx={waving ? 202 : 202}
          cy={waving ? 78 : 194}
          rx={10}
          ry={9}
          fill={colors.coral}
          stroke={colors.outline}
          strokeWidth={5}
        />
      </G>
    </Svg>
  );
}
