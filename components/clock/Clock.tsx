import React, { useMemo } from "react";
import {View, StyleSheet, useWindowDimensions, ViewStyle} from "react-native";
import ClockHand from "./ClockHand";
import { useClock } from "./hooks/useClock";
import { Timezone } from "../../services/timezoneApi";
import Ticks from "./Ticks";

type ClockProps = {
    timezone?: Timezone;
};

function Clock({ timezone }: ClockProps) {
    const { hoursAngle, minutesAngle, secondsAngle } = useClock(timezone);
    const {width, height} = useWindowDimensions();
    const clockDiameter = Math.min(width, height) - 20;

    const clockCircle = useMemo<ViewStyle>(() => {
        return {
            width: clockDiameter,
            height: clockDiameter,
            borderRadius: clockDiameter / 2,
            borderWidth: 5,
            borderColor: '#000',
            justifyContent: 'center',
            alignItems: 'center',
        };
    }, [clockDiameter]);

    return (
        <View style={styles.clockContainer}>
            <View style={clockCircle}>  
                <Ticks clockRadius={clockDiameter / 2 - 10} />
                <ClockHand
                    angle={minutesAngle}
                    length={clockDiameter / 2 - 40}
                    width={4}
                    color="black"
                    clockRadius={clockDiameter / 2}
                />
                <ClockHand
                    angle={hoursAngle}
                    length={clockDiameter / 2 - 60}
                    width={6}
                    color="black"
                    clockRadius={clockDiameter / 2}
                />
                <ClockHand
                    angle={secondsAngle}
                    length={clockDiameter / 2 - 20}
                    width={2}
                    color="red"
                    clockRadius={clockDiameter / 2}
                />
            </View>
        </View>
    );
}

export default Clock;

const styles = StyleSheet.create({
   clockContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    },
});