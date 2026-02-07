import axios from "axios";

const API_URL = "https://api.timezonedb.com/v2.1/";

const httpClient = axios.create({
    baseURL: API_URL,
});

export type TimeZone = {
    countryCode: string;
    countryName: string;
    zoneName: string;
    gmtOffset: number;
    timestamp: number;
};

export const timezoneApi = {
    getTimezones: async () : Promise<TimeZone[]> => {
        const response = await httpClient.get("list-time-zone", { params: { key: "YS0N5IEXMUDG", format: "json" } });
        return response.data.zones;
    }
};