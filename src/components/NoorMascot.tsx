import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import Svg, { Ellipse, Path, Circle, G } from 'react-native-svg';

interface Props {
  size?: number;
  animate?: boolean;
}

export default function NoorMascot({ size = 120, animate = true }: Props) {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const blinkAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!animate) return;

    const float = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -9, duration: 2000, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    );

    const blink = Animated.loop(
      Animated.sequence([
        Animated.delay(4500),
        Animated.timing(blinkAnim, { toValue: 0.2, duration: 80, useNativeDriver: true }),
        Animated.timing(blinkAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
      ])
    );

    float.start();
    blink.start();
    return () => { float.stop(); blink.stop(); };
  }, [animate]);

  const w = size;
  const h = size * 1.05;

  return (
    <Animated.View style={{ width: w, height: h, transform: [{ translateY: floatAnim }] }}>
      <Svg viewBox="0 0 200 210" width={w} height={h}>
        {/* shadow */}
        <Ellipse cx="100" cy="190" rx="42" ry="9" fill="#1F3D38" opacity={0.06} />

        {/* body */}
        <Ellipse cx="100" cy="122" rx="62" ry="58" fill="#FFFFFF" />
        <Ellipse cx="100" cy="150" rx="45" ry="37" fill="#E7F5EF" />

        {/* ears */}
        <Path d="M44 98 Q14 94 8 112 Q30 120 49 119 Z" fill="#E7F5EF" />
        <Path d="M44 112 Q12 118 15 136 Q35 133 50 125 Z" fill="#D6EFE6" />
        <Path d="M150 108 Q177 116 168 143 Q150 152 137 132 Q140 116 150 108 Z" fill="#D6EFE6" />

        {/* ears top tufts */}
        <Ellipse cx="91" cy="64" rx="6.5" ry="13" fill="#D6EFE6" transform="rotate(-17 91 64)" />
        <Ellipse cx="104" cy="60" rx="6.5" ry="14" fill="#C6E9DD" transform="rotate(8 104 60)" />

        {/* halo */}
        <Ellipse cx="100" cy="47" rx="33" ry="8.5" fill="none" stroke="#F2C75B" strokeWidth={4} opacity={0.9} />

        {/* cheeks */}
        <Circle cx="74" cy="118" r="9" fill="#FFC3B0" opacity={0.65} />
        <Circle cx="126" cy="118" r="9" fill="#FFC3B0" opacity={0.65} />

        {/* eyes */}
        <Animated.View style={{ opacity: blinkAnim }}>
          <G>
            <Circle cx="84" cy="105" r="7.5" fill="#22433D" />
            <Circle cx="116" cy="105" r="7.5" fill="#22433D" />
            <Circle cx="86.5" cy="102" r="2.4" fill="#fff" />
            <Circle cx="118.5" cy="102" r="2.4" fill="#fff" />
          </G>
        </Animated.View>

        {/* nose */}
        <Path d="M100 112 L92 122 Q100 128 108 122 Z" fill="#F6A65A" />
      </Svg>
    </Animated.View>
  );
}
