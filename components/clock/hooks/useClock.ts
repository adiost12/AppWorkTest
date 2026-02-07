import React, {useState, useEffect} from "react";
import { useQuery } from "@tanstack/react-query";
import { timezoneApi } from "../../../services/timezoneApi";

export function useClock() {
    const [time, setTime] =  useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const { data: timezones, isLoading } = useQuery({
        queryKey: ["timezones"],
        queryFn: async () => {
            const timezones = timezoneApi.getTimezones();
            return timezones;
        }
    });
    return {
        time,
        timezones,
    };
}