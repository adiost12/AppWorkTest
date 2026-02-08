import { useQuery } from "@tanstack/react-query";
import { timezoneApi } from "../../../services/timezoneApi";
import { getAllTimezones, saveTimezones } from "../../../services/timezoneDBApi";


export const useTimezonePicker = () => {
    const { data: timezones, isLoading } = useQuery({
        queryKey: ["timezones"],
        queryFn: async () => {
            try {
                const cachedTimezones = await getAllTimezones();
                console.log("Cached timezones:", cachedTimezones);
                if (cachedTimezones.length > 0) {
                    return cachedTimezones;
                }
            } catch (error) {
                console.error("Failed to load cached timezones:", error);
            }
            const zones = await timezoneApi.getTimezones();
            await saveTimezones(zones);
            return await getAllTimezones();
        },
    });

    return {
        timezones,
        isLoading,
    };
}