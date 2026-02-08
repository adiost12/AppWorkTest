import React from "react";
import {View, StyleSheet} from "react-native";

type TicksProps = {
    clockRadius: number;
};

const TICKS_COUNT = 60;
const HOUR_TICK_INTERVAL = 5;
const TICKS_INTERVAL = 360 / TICKS_COUNT;

const Ticks = React.memo(({clockRadius}: TicksProps) => {
    return (
        <View style={styles.ticksContainer}>
            {[...Array(TICKS_COUNT)].map((_, i) => {
                const angle = i * TICKS_INTERVAL;
                const isHourTick = i % HOUR_TICK_INTERVAL === 0;
                const tickLength = isHourTick ? clockRadius / 20 : clockRadius / 30;
                const tickWidth = isHourTick ? 3 : 1;
                return (
                    <View
                        key={i}
                        style={[
                            styles.tick,
                            {
                                width: tickWidth,
                                height: tickLength,
                                top: clockRadius - tickLength +5,
                                transform: [
                                    {rotate: `${angle}deg`},
                                    {translateY: -clockRadius},
                                ],
                            },
                        ]}
                    />
                );
            })}
        </View>
    );
});

export default Ticks;

const styles = StyleSheet.create({
    ticksContainer: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    tick: {
        position: 'absolute',
        transformOrigin: 'bottom center',
        borderRadius: 1,
        backgroundColor: '#000',
    },
});