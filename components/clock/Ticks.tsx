import React from "react";
import {View, StyleSheet} from "react-native";

type TicksProps = {
    clockRadius: number;
};

const Ticks = React.memo(({clockRadius}: TicksProps) => {
    return (
        <View style={styles.ticksContainer}>
            {[...Array(60)].map((_, i) => {
                const angle = i * 6;
                const isHourTick = i % 5 === 0;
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