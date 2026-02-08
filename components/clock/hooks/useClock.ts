import {useState, useEffect} from "react";
import { Timezone } from "../../../services/timezoneApi";

export function useClock(timezone?: Timezone) {
    const [time, setTime] =  useState<string>(() => {
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone ? timezone.zoneName : 'UTC',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        });
        return formatter.format(new Date());
    });

    useEffect(() => {
        const timer = setInterval(() => {
            const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone ? timezone.zoneName : 'UTC',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        });
            setTime(formatter.format(new Date()));
        }, 100);
        return () => clearInterval(timer);
    }, [timezone]);

    return {
        time,
    };
}