import React from 'react';
import { Circle, G, Path } from 'react-native-svg';

import { colors } from '../../../theme/colors';

interface CoilChainProps {
  points: Array<{ x: number; y: number; r: number }>;
  fill?: string;
  outline?: string;
}

/** A row of overlapping circles that reads as an intestine / coil texture. */
export function CoilChain({ points, fill = colors.coral, outline = colors.outline }: CoilChainProps) {
  return (
    <G>
      {points.map((p, i) => (
        <Circle key={i} cx={p.x} cy={p.y} r={p.r} fill={fill} stroke={outline} strokeWidth={4} />
      ))}
    </G>
  );
}

interface FaceProps {
  cx: number;
  cy: number;
  eyeGap?: number;
  eyeSize?: number;
  smileWidth?: number;
  smileDrop?: number;
  blushGap?: number;
}

export function Face({ cx, cy, eyeGap = 22, eyeSize = 7, smileWidth = 20, smileDrop = 10, blushGap = 34 }: FaceProps) {
  return (
    <G>
      <Circle cx={cx - blushGap} cy={cy + 10} r={11} fill={colors.blush} opacity={0.55} />
      <Circle cx={cx + blushGap} cy={cy + 10} r={11} fill={colors.blush} opacity={0.55} />

      <Circle cx={cx - eyeGap} cy={cy} r={eyeSize} fill={colors.outline} />
      <Circle cx={cx + eyeGap} cy={cy} r={eyeSize} fill={colors.outline} />
      <Circle cx={cx - eyeGap + 2.4} cy={cy - 2.4} r={2} fill={colors.white} />
      <Circle cx={cx + eyeGap + 2.4} cy={cy - 2.4} r={2} fill={colors.white} />

      <G>
        <SmileMouth cx={cx} cy={cy + smileDrop} width={smileWidth} />
      </G>
    </G>
  );
}

function SmileMouth({ cx, cy, width }: { cx: number; cy: number; width: number }) {
  const x1 = cx - width / 2;
  const x2 = cx + width / 2;
  const d = `M${x1} ${cy} Q${cx} ${cy + width * 0.55} ${x2} ${cy}`;
  return <Path d={d} stroke={colors.outline} strokeWidth={4.5} strokeLinecap="round" fill="none" />;
}
