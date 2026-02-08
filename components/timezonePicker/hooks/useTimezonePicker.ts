import { useQuery } from "@tanstack/react-query";
import { timezoneApi } from "../../../services/timezoneApi";
import { getAllTimezones, saveTimezones } from "../../../services/timezoneDBApi";


export const useTimezonePicker = () => {
    const { data: timezones, isLoading } = useQuery({
        queryKey: ["timezones"],
        queryFn: async () => {
            try {
                const cachedTimezones = await getAllTimezones();
                if (cachedTimezones.length > 0) {
                    return cachedTimezones;
                }
            } catch (error) {
                console.error("Failed to load cached timezones:", error);
            }
            try {
                const zones = await timezoneApi.getTimezones();
                await saveTimezones(zones);
                return zones.sort((a, b) => a.countryName.localeCompare(b.countryName));
            } catch (error) {
                console.error("Failed to fetch timezones from API:", error);
                return [];
            }
           
        },
    });

    return {
        timezones,
        isLoading,
    };
}