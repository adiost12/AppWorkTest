import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { TimeZone } from '../services/timezoneApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TimezonePickerState = {
    selectedTimezone: TimeZone | null;
    setSelectedTimezone: (timezone: TimeZone) => void;
};

export const useTimezoneStore = create<TimezonePickerState>()(
    persist(
        (set) => ({
            selectedTimezone: null,
            setSelectedTimezone: (timezone: TimeZone) => set({ selectedTimezone: timezone }),
        }),
        {
            name: 'timezone',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);