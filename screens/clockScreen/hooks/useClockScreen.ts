import { useState } from "react";
import { useTimezoneStore } from "../../../store/timezoneStore";

export function useClockScreen() {
     const {selectedTimezone, setSelectedTimezone, hydrated} = useTimezoneStore();
     const [isTimezonePickerOpen, setIsTimezonePickerOpen] = useState(false);

    return {
        selectedTimezone,
        setSelectedTimezone,
        hydrated,
        isTimezonePickerOpen,
        setIsTimezonePickerOpen,
    };
}