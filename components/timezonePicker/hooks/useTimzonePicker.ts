import { useQuery } from "@tanstack/react-query";
import { timezoneApi } from "../../../services/timezoneApi";


export const useTimezonePicker = () => {
    const { data: timezones, isLoading } = useQuery({
        queryKey: ["timezones"],
        queryFn: async () => {
            return await timezoneApi.getTimezones();
        },
    });

    return {
        timezones,
        isLoading,
    };
}