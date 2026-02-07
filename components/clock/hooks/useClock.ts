import React, {useState, useEffect} from "react";
import { useQuery } from "@tanstack/react-query";
import { timezoneApi } from "../../../services/timezoneApi";
import { useTimezoneStore } from "../../../store/timezoneStore";

export function useClock() {
    const [time, setTime] =  useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const {selectedTimezone, setSelectedTimezone} = useTimezoneStore();
    return {
        time,
        selectedTimezone,
        setSelectedTimezone
    };
}