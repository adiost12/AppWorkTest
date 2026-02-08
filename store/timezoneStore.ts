import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Timezone } from '../services/timezoneApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TimezonePickerState = {
    selectedTimezone: Timezone | null;
    setSelectedTimezone: (timezone: Timezone) => void;
    hydrated: boolean;
    setHydrated: (hydrated: boolean) => void;
};

export const useTimezoneStore = create<TimezonePickerState>()(
    persist(
        (set) => ({
            selectedTimezone: null,
            setSelectedTimezone: (timezone: Timezone) => set({ selectedTimezone: timezone }),
            hydrated: false,
            setHydrated: (hydrated: boolean) => set({ hydrated }),
        }),
        {
            name: 'timezone',
            storage: createJSONStorage(() => AsyncStorage),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    state.setHydrated(true);
                }
            }
        }   
    )
);