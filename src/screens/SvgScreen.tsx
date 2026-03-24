import React, { useState, useRef } from 'react';
import { Animated, View, Text, TouchableOpacity } from 'react-native';
import Svg, { Text as SvgText } from 'react-native-svg';

import {
  PinchGestureHandler,
  PanGestureHandler,
  TapGestureHandler,
  State,
} from 'react-native-gesture-handler';

import Flower from '../../assets/Flower.svg';
import { coordinates } from '../data/coordinate';
import NumberButton from '../components/NumberButton';

export default function SvgScreen() {
  const [activeDot, setActiveDot] = useState<number | null>(null);

  const layout = useRef({ width: 1, height: 1 });

  const VIEWBOX_WIDTH = 1920;
  const VIEWBOX_HEIGHT = 1080;

  const pinchRef = useRef(null);
  const panRef = useRef(null);
  const tapRef = useRef(null);

  // SCALE
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pinchScale = useRef(new Animated.Value(1)).current;
  const baseScale = useRef(1);

  // TRANSLATE
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  // PAN
  const panX = useRef(new Animated.Value(0)).current;
  const panY = useRef(new Animated.Value(0)).current;
  const lastPanX = useRef(0);
  const lastPanY = useRef(0);

  // 🔥 RESET FUNCTION (NEW)
  const resetZoom = () => {
    setActiveDot(null);

    baseScale.current = 1;
    lastPanX.current = 0;
    lastPanY.current = 0;

    pinchScale.setValue(1);

    translateX.setOffset(0);
    translateY.setOffset(0);
    translateX.setValue(0);
    translateY.setValue(0);

    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // DOUBLE TAP
  const onDoubleTap = (event: any) => {
    if (event.nativeEvent.state === State.ACTIVE) {
      const { x, y } = event.nativeEvent;

      if (activeDot === null) {
        const scale = 2.5;

        pinchScale.setValue(1);

        baseScale.current = scale;
        scaleAnim.setValue(1);

        const dx = (layout.current.width / 2 - x) * (scale - 1);
        const dy = (layout.current.height / 2 - y) * (scale - 1);

        lastPanX.current = dx;
        lastPanY.current = dy;

        translateX.setOffset(0);
        translateY.setOffset(0);

        translateX.setValue(dx);
        translateY.setValue(dy);

        Animated.timing(scaleAnim, {
          toValue: scale,
          duration: 300,
          useNativeDriver: true,
        }).start();

        setActiveDot(0);
      } else {
        resetZoom(); // ✅ reuse
      }
    }
  };

  // BUTTON ZOOM
  const zoomToPoint = (index: number) => {
    const point = coordinates[index];
    const scale = 2.5;

    pinchScale.setValue(1);

    baseScale.current = scale;
    scaleAnim.setValue(1);

    const x = (point.x / VIEWBOX_WIDTH) * layout.current.width;
    const y = (point.y / VIEWBOX_HEIGHT) * layout.current.height;

    const dx = (layout.current.width / 2 - x) * (scale - 1);
    const dy = (layout.current.height / 2 - y) * (scale - 1);

    lastPanX.current = dx;
    lastPanY.current = dy;

    translateX.setOffset(0);
    translateY.setOffset(0);

    translateX.setValue(dx);
    translateY.setValue(dy);

    Animated.timing(scaleAnim, {
      toValue: scale,
      duration: 300,
      useNativeDriver: true,
    }).start();

    setActiveDot(index);
  };

  // PINCH
  const onPinchEvent = Animated.event(
    [{ nativeEvent: { scale: pinchScale } }],
    { useNativeDriver: true }
  );

  const onPinchStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      baseScale.current *= event.nativeEvent.scale;

      pinchScale.setValue(1);
      scaleAnim.setValue(baseScale.current);
    }
  };

  // PAN
  const onPanEvent = Animated.event(
    [
      {
        nativeEvent: {
          translationX: panX,
          translationY: panY,
        },
      },
    ],
    { useNativeDriver: true }
  );

  const onPanStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      lastPanX.current += event.nativeEvent.translationX;
      lastPanY.current += event.nativeEvent.translationY;

      translateX.setOffset(lastPanX.current);
      translateX.setValue(0);

      translateY.setOffset(lastPanY.current);
      translateY.setValue(0);
    }
  };

  return (
    <>
      <TapGestureHandler
        ref={tapRef}
        numberOfTaps={2}
        onHandlerStateChange={onDoubleTap}
        waitFor={pinchRef}
      >
        <Animated.View style={{ flex: 1 }}>
          <PinchGestureHandler
            ref={pinchRef}
            simultaneousHandlers={[panRef, tapRef]}
            onGestureEvent={onPinchEvent}
            onHandlerStateChange={onPinchStateChange}
          >
            <Animated.View style={{ flex: 1 }}>
              <PanGestureHandler
                ref={panRef}
                simultaneousHandlers={[pinchRef]}
                onGestureEvent={onPanEvent}
                onHandlerStateChange={onPanStateChange}
              >
                <Animated.View
                  style={{ flex: 1 }}
                  onLayout={(e) => {
                    layout.current = e.nativeEvent.layout;
                  }}
                >
                  <Animated.View
                    style={{
                      flex: 1,
                      transform: [
                        { translateX: Animated.add(translateX, panX) },
                        { translateY: Animated.add(translateY, panY) },
                        {
                          scale: Animated.multiply(scaleAnim, pinchScale),
                        },
                      ],
                    }}
                  >
                    <Flower width="100%" height="100%" />

                    <Svg
                      style={{ position: 'absolute', top: 0, left: 0 }}
                      width="100%"
                      height="100%"
                      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
                    >
                      {coordinates.map((p, i) => (
                        <SvgText
                          key={i}
                          x={p.x}
                          y={p.y}
                          fontSize="40"
                          fill="red"
                          textAnchor="middle"
                        >
                          {i + 1}
                        </SvgText>
                      ))}
                    </Svg>
                  </Animated.View>
                </Animated.View>
              </PanGestureHandler>
            </Animated.View>
          </PinchGestureHandler>
        </Animated.View>
      </TapGestureHandler>

      {/* BUTTONS */}
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          padding: 10,
        }}
      >
        {coordinates.map((_, i) => (
          <NumberButton
            key={i}
            label={i + 1}
            onPress={() => zoomToPoint(i)}
          />
        ))}

        {/* 🔥 RESET BUTTON */}
        <TouchableOpacity
          onPress={resetZoom}
          style={{
            marginTop: 10,
            padding: 10,
            backgroundColor: 'black',
            borderRadius: 8,
          }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            Reset Zoom
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}