import React, { useMemo} from "react";
import {View, StyleSheet, useWindowDimensions, Text, ViewStyle} from "react-native";
import ClockHand from "./ClockHand";
import { useClock } from "./hooks/useClock";

function Clock() {
    const {time, timezones} = useClock();
    const width = Math.min(useWindowDimensions().width, useWindowDimensions().height) - 20;

    const clockCircle = useMemo<ViewStyle>(() => {
        return {
            width: width,
            height: width,
            borderRadius: width / 2,
            borderWidth: 5,
            borderColor: '#000',
            justifyContent: 'center',
            alignItems: 'center',
        };
    }, [width]);

    return (
        <View style={styles.clockContainer}>
            <View style={clockCircle}>  
                <ClockHand
                    angle={time.getUTCMinutes() * 6 + time.getUTCSeconds() * 0.1}
                    length={width / 2 - 40}
                    width={4}
                    color="black"
                    clockRadius={width / 2}
                />
                <ClockHand
                    angle={(time.getUTCHours() % 12) * 30 + time.getUTCMinutes() * 0.5}
                    length={width / 2 - 60}
                    width={6}
                    color="black"
                    clockRadius={width / 2}
                />
                <ClockHand
                    angle={time.getUTCSeconds() * 6}
                    length={width / 2 - 20}
                    width={2}
                    color="red"
                    clockRadius={width / 2}
                />
            </View>
        </View>
    );
}

export default Clock;

const styles = StyleSheet.create({
   clockContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    },
});