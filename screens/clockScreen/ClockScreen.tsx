import React from "react";
import {View, StyleSheet, Pressable, Text, useWindowDimensions} from "react-native";
import Clock from "../../components/clock/Clock";
import { useClockScreen } from "./hooks/useClockScreen";
import TimezonePicker from "../../components/timezonePicker/TimezonePicker";

export function ClockScreen() {
    const {selectedTimezone, setSelectedTimezone, hydrated, isTimezonePickerOpen, setIsTimezonePickerOpen} = useClockScreen();
    const {width, height} = useWindowDimensions();
    
    if (!hydrated) {
        return (
            null
        );
    }
    const containerStyle = [
        styles.container,
        width > height ? styles.row : styles.column,
    ];

    return (
        <View style={containerStyle}>
            <Pressable
                onPress={() => setIsTimezonePickerOpen(true)}
                style={styles.timeZonePickerButton}
            >
            <Text style={styles.timeZonePickerButtonText}>
                {selectedTimezone ? selectedTimezone.countryName : 'Select a timezone'}
            </Text>
            </Pressable>
            <TimezonePicker isOpen={isTimezonePickerOpen} onSelect={setSelectedTimezone} onClose={() => setIsTimezonePickerOpen(false) } />
            <Clock timezone={selectedTimezone?? undefined} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    row: {
        flexDirection: 'row',
    },
    column: {
        flexDirection: 'column',
    },
    timeZonePickerButton: {
        alignSelf: 'flex-start',
        padding: 30,
    },
    timeZonePickerButtonText: {
        fontSize: 16,
        color: '#007AFF',
    },
});