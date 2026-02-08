import axios from "axios";

const API_URL = "https://api.timezonedb.com/v2.1/";

const httpClient = axios.create({
    baseURL: API_URL,
});

export type Timezone = {
    countryCode: string;
    countryName: string;
    zoneName: string;
    gmtOffset: number;
    timestamp: number;
};

export const timezoneApi = {
    // I am using the free key from the site. normally i would have used the env file to hide it, but either way both pushing the file and 
    // using the key hard coded is not a good idea, so i will just ignore this for now.
    getTimezones: async () : Promise<Timezone[]> => {
        const response = await httpClient.get("list-time-zone", { params: { key: "YS0N5IEXMUDG", format: "json" } });
        return response.data.zones || [];
    }
};