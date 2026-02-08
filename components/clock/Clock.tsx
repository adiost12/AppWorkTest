import React, { useMemo } from "react";
import {View, StyleSheet, useWindowDimensions, ViewStyle} from "react-native";
import ClockHand from "./ClockHand";
import { useClock } from "./hooks/useClock";
import { Timezone } from "../../services/timezoneApi";

type ClockProps = {
    timezone?: Timezone;
};

function Clock({ timezone }: ClockProps) {
    const { time } = useClock(timezone);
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
        <View style={[styles.clockContainer, {flexDirection: width > height ? 'row' : 'column'}]}>
            <View style={clockCircle}>  
                <ClockHand
                    angle={parseInt(time.split(':')[1], 10) * 6 + parseInt(time.split(':')[2], 10) * 0.1}
                    length={clockDiameter / 2 - 40}
                    width={4}
                    color="black"
                    clockRadius={clockDiameter / 2}
                />
                <ClockHand
                    angle={((parseInt(time.split(':')[0], 10)) % 12) * 30 + parseInt(time.split(':')[1], 10) * 0.5}
                    length={clockDiameter / 2 - 60}
                    width={6}
                    color="black"
                    clockRadius={clockDiameter / 2}
                />
                <ClockHand
                    angle={parseInt(time.split(':')[2], 10) * 6}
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