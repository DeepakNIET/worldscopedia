import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

export const getCountryData = async () => {
  try {
    const res = await api.get(
      "/all?fields=name,population,region,capital,currencies,flags,area",
    );
    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch country data");
  }
};

// HTTP GET METHOD for individual country name
export const getCountryIndData = async (name) => {
  try {
    const res = await api.get(
      `/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags,area`,
    );
    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || `Failed to fetch data for ${name}`);
  }
};
