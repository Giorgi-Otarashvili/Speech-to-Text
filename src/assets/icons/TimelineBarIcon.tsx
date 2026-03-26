import React from 'react';
import Svg, { Rect, SvgProps } from 'react-native-svg';

export function TimelineBarIcon(props: SvgProps) {
  return (
    <Svg width={287} height={5} viewBox="0 0 287 5" fill="none" {...props}>
      <Rect width={287} height={5} rx={2.5} fill="#D9D9D9" />
    </Svg>
  );
}

