import {useState, useEffect, useMemo} from "react";
import { Timezone } from "../../../services/timezoneApi";

type ClockState = {
    hours: number;
    minutes: number;
    seconds: number;
};

export function useClock(timezone?: Timezone) {
    const formatter = useMemo(() => {
        const formatterOptions: Intl.DateTimeFormatOptions = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        };
        if (timezone) {
            formatterOptions.timeZone = timezone.zoneName;
        }
        return new Intl.DateTimeFormat('en-US', formatterOptions);
    }, [timezone]);

    const [time, setTime] = useState<ClockState>(() => {
        const [hours, minutes, seconds] = formatter.format(new Date()).split(':').map(Number);
        return { hours, minutes, seconds };
    });

    useEffect(() => {
        const updateTime = () => {
            const [hours, minutes, seconds] = formatter.format(new Date()).split(':').map(Number);
            setTime({ hours, minutes, seconds });
        };

        const timer = setInterval(updateTime, 500);
        return () => clearInterval(timer);
    }, [formatter]);

    const hoursAngle = useMemo(() => {
        const { hours, minutes } = time;
        return (hours % 12) * 30 + (minutes / 60) * 30;
    }, [time]);

    const minutesAngle = useMemo(() => {
        const { minutes, seconds } = time;
        return minutes * 6 + (seconds / 60) * 6;
    }, [time]);

    const secondsAngle = useMemo(() => {
        const { seconds } = time;
        return seconds * 6;
    }, [time]);

    return {
        hoursAngle,
        minutesAngle,
        secondsAngle,
    };
}