import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../../../theme/colors';

export function Badge({ size = 120 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d="M40 70 L20 108 L45 100 L58 118 L74 82 Z" fill={colors.blueLight} stroke={colors.outline} strokeWidth={4} />
      <Path d="M80 70 L100 108 L75 100 L62 118 L46 82 Z" fill={colors.blueLight} stroke={colors.outline} strokeWidth={4} />

      <Circle cx={60} cy={55} r={45} fill={colors.yellow} stroke={colors.outline} strokeWidth={6} />
      <Circle cx={60} cy={55} r={34} fill={colors.card} stroke={colors.outline} strokeWidth={4} />

      <Path
        d="M60 32 L67 47 L84 49 L71 60 L75 77 L60 68 L45 77 L49 60 L36 49 L53 47 Z"
        fill={colors.starGold}
        stroke={colors.outline}
        strokeWidth={3}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
