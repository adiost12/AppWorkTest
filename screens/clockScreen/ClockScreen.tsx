import React from "react";
import {View, StyleSheet, Pressable, Text} from "react-native";
import Clock from "../../components/clock/Clock";
import { useClockScreen } from "./hooks/useClockScreen";
import TimezonePicker from "../../components/timezonePicker/TimezonePicker";

export function ClockScreen() {
    const {selectedTimezone, setSelectedTimezone, hydrated, isTimezonePickerOpen, setIsTimezonePickerOpen} = useClockScreen();
    
    if (!hydrated) {
        return (
            null
        );
    }
    return (
        <View style={styles.container}>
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
    timeZonePickerButton: {
        alignSelf: 'flex-start',
        padding: 10,
    },
    timeZonePickerButtonText: {
        fontSize: 16,
        color: '#007AFF',
    },
});