import React, { useMemo, useState} from "react";
import {View, StyleSheet, useWindowDimensions, Text, ViewStyle, Pressable} from "react-native";
import ClockHand from "./ClockHand";
import { useClock } from "./hooks/useClock";
import TimezonePicker from "../timezonePicker/TimezonePicker";

function Clock() {
    const {time, selectedTimezone, setSelectedTimezone} = useClock();
    const [isTimezonePickerOpen, setIsTimezonePickerOpen] = useState(false);
    const {width, height} = useWindowDimensions();
    const clockDiameter = Math.min(width, height) - 20;
    const hoursOffset = selectedTimezone ? selectedTimezone.gmtOffset / 3600 : 0;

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
            <Pressable
            onPress={() => setIsTimezonePickerOpen(true)}
            style={styles.timeZonePickerButton}
            >
            <Text style={styles.timeZonePickerButtonText}>
            {selectedTimezone ? selectedTimezone.countryName : 'Select a timezone'}
            </Text>
            </Pressable>
            <TimezonePicker isOpen={isTimezonePickerOpen} onSelect={setSelectedTimezone} onClose={() => setIsTimezonePickerOpen(false) } />
            <View style={clockCircle}>  
                <ClockHand
                    angle={time.getUTCMinutes() * 6 + time.getUTCSeconds() * 0.1}
                    length={clockDiameter / 2 - 40}
                    width={4}
                    color="black"
                    clockRadius={clockDiameter / 2}
                />
                <ClockHand
                    angle={((time.getUTCHours() + hoursOffset) % 12) * 30 + time.getUTCMinutes() * 0.5}
                    length={clockDiameter / 2 - 60}
                    width={6}
                    color="black"
                    clockRadius={clockDiameter / 2}
                />
                <ClockHand
                    angle={time.getUTCSeconds() * 6}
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
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
    },
    timeZonePickerButton: {
        alignSelf: 'flex-start',
        padding: 10,
    },
    timeZonePickerButtonText: {
        fontSize: 16,
        color: '#007AFF',
    },
});