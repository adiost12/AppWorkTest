import { useQuery } from "@tanstack/react-query";
import { timezoneApi } from "../../../services/timezoneApi";
import { getAllTimezones, saveTimezones } from "../../../services/timezoneDBApi";


export const useTimezonePicker = () => {
    const { data: timezones, isLoading, error } = useQuery({
        queryKey: ["timezones"],
        queryFn: async () => {
            try {
                const cachedTimezones = await getAllTimezones();
                if (cachedTimezones.length > 0) {
                    return cachedTimezones;
                }
            } catch (dbError) {
                console.error("Failed to load cached timezones:", dbError);
            }
            try {
                const zones = await timezoneApi.getTimezones();
                await saveTimezones(zones);
                return zones.sort((a, b) => a.countryName.localeCompare(b.countryName));
            } catch (apiError) {
                console.error("Failed to fetch timezones from API:", apiError);
                return [];
            }
           
        },
    });

    return {
        timezones,
        isLoading,
        error,
    };
}