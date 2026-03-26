import React from 'react';
import Svg, { Circle, SvgProps } from 'react-native-svg';

export function TimelineDotIcon(props: SvgProps) {
  return (
    <Svg width={14} height={14} viewBox="0 0 14 14" fill="none" {...props}>
      <Circle cx={7} cy={7} r={7} fill="#2FA2FE" />
    </Svg>
  );
}

