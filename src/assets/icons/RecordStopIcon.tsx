import React from 'react';
import Svg, { Rect, SvgProps } from 'react-native-svg';

export function RecordStopIcon(props: SvgProps) {
  return (
    <Svg width={52} height={52} viewBox="0 0 52 52" fill="none" {...props}>
      <Rect width={52} height={52} rx={10} fill="#F65959" />
      <Rect x={18.5} y={19} width={15} height={15} rx={4} fill="#FFFFFF" />
    </Svg>
  );
}

