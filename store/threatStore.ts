import { create } from "zustand";

type Category = {
  type: string;
  count: number;
};

type Threat = {
  ip: string;
  country: string;
  severity: string;
  source: string;
  time: string;
};

type ThreatState = {
  critical: number;
  high: number;
  medium: number;
  low: number;

  categories: Category[];
  liveThreats: Threat[];

  loading: boolean;
  error: string;
  lastUpdated: string;

  fetchThreats: () => Promise<void>;
};

export const useThreatStore = create<ThreatState>((set) => ({
  critical: 0,
  high: 0,
  medium: 0,
  low: 0,

  categories: [],
  liveThreats: [],

  loading: false,
  error: "",
  lastUpdated: "",

  fetchThreats: async () => {
    set({
      loading: true,
      error: "",
    });

    try {
      const response = await fetch("/api/dashboard");

      const data = await response.json();

      if (!response.ok) {
        set({
          loading: false,
          error: data.error || "Unable to fetch dashboard data.",
        });

        return;
      }

      set({
        critical: data.summary.critical,
        high: data.summary.high,
        medium: data.summary.medium,
        low: data.summary.low,

        categories: data.categories,
        liveThreats: data.liveThreats,

        lastUpdated: new Date().toLocaleTimeString(),

        loading: false,
        error: "",
      });
    } catch (error) {
      console.error(error);

      set({
        loading: false,
        error: "Unable to load threat intelligence data.",
      });
    }
  },
}));