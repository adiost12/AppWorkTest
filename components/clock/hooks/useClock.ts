import {useState, useEffect, useMemo} from "react";
import { Timezone } from "../../../services/timezoneApi";

type ClockState = {
    hours: number;
    minutes: number;
    seconds: number;
};

const SECONDS_INTERVAL = 1000;
const DEGREES_PER_HOUR = 30;
const DEGREES_PER_MINUTE = 6;
const DEGREES_PER_SECOND = 6;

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

        const timer = setInterval(updateTime, SECONDS_INTERVAL);
        return () => clearInterval(timer);
    }, [formatter]);

    const hoursAngle = useMemo(() => {
        const { hours, minutes } = time;
        return (hours % 12) * DEGREES_PER_HOUR + (minutes / 60) * DEGREES_PER_HOUR;
    }, [time]);

    const minutesAngle = useMemo(() => {
        const { minutes, seconds } = time;
        return minutes * DEGREES_PER_MINUTE + (seconds / 60) * DEGREES_PER_MINUTE;
    }, [time]);

    const secondsAngle = useMemo(() => {
        const { seconds } = time;
        return seconds * DEGREES_PER_SECOND ;
    }, [time]);

    return {
        hoursAngle,
        minutesAngle,
        secondsAngle,
    };
}