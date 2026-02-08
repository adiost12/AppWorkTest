import React, { useCallback } from "react";
import {View, Modal, StyleSheet, Pressable, FlatList, Text} from "react-native";
import { useTimezonePicker } from "./hooks/useTimezonePicker";
import { Timezone } from "../../services/timezoneApi";


type TimezonePickerProps = {
    isOpen: boolean;
    onSelect: (timezone: Timezone) => void;
    onClose: () => void;
};


const ListEmptyComponent = () => <Text>No timezones available</Text>;

function TimezonePicker(props: TimezonePickerProps) {
    const { isOpen, onSelect, onClose } = props;
    const { timezones, error } = useTimezonePicker();

    const handleTimezoneSelect = useCallback(
        (timezone: Timezone) => {
        onSelect(timezone);
        onClose();
        },
        [onSelect, onClose],
    );

    const renderItem = useCallback(
        ({ item }: { item: Timezone }) => {
        return (
            <Pressable
            key={item.countryCode}
            style={[
                styles.timezoneMenuItem,
            ]}
            onPress={() => handleTimezoneSelect(item)}
            >
                <View style={styles.timezoneMenuItemCountry}>
                    <Text style={styles.timezoneMenuItemText} numberOfLines={3} ellipsizeMode="tail">
                        {item.countryName} ({item.zoneName})
                    </Text>
                </View>
                <View style={styles.timezoneItemOffset}>
                    <Text style={styles.timezoneMenuItemText}>
                        {item.gmtOffset >= 0 ? `GMT+${item.gmtOffset / 3600}` : `GMT${item.gmtOffset / 3600}`}
                    </Text>
                </View>
            </Pressable>
        );
        },
        [handleTimezoneSelect],
    );

    if (error) {
        return (
            <Modal
            visible={isOpen}
            onRequestClose={onClose}
            transparent
            animationType="slide"
            presentationStyle="overFullScreen"
            supportedOrientations={['portrait','landscape']}
            >
                <View style={styles.overlay}>
                    <View style={styles.error}>
                        <Text style={styles.headerText}>Failed to load timezones</Text>
                        <Pressable onPress={onClose} style={styles.closeButton}>
                            <Text style={styles.closeButtonText}>
                                ✕
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        );
    }

    return (
        <Modal
        visible={isOpen}
        onRequestClose={onClose}
        transparent
        animationType="slide"
        presentationStyle="overFullScreen"
        supportedOrientations={['portrait','landscape']}
        >
        <View style={styles.overlay}>
            <View
            style={styles.timezoneMenu}
            >
            <View style={styles.header}>
                <Text style={styles.headerText}>
                Choose Timezone
                </Text>
                <Pressable onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>
                    ✕
                </Text>
                </Pressable>
            </View>
            <FlatList
                data={timezones}
                renderItem={renderItem}
                keyExtractor={(item) => item.zoneName}
                ListEmptyComponent={ListEmptyComponent}
            />
            </View>
        </View>
        </Modal>
  );
}

export default TimezonePicker; 

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    timezoneMenu: {
        width: '80%',
        maxHeight: '60%',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    closeButton: {
        padding: 5,
    },
    closeButtonText: {
        fontSize: 18,
    },
    timezoneMenuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        height: 60,
    },
    timezoneMenuItemCountry: {
        flex: 3,
    },
    timezoneItemOffset: {
        flex: 1,
        textAlign: 'right',
    },
    timezoneMenuItemText: {
        fontSize: 16,

    },
    error: {
        backgroundColor: '#eee',
        borderRadius: 10,
        padding: 20,
        flexDirection: 'row',
    }
});