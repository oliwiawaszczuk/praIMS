import {apiClient} from "@/src/api/client";
import {mzPixel} from "@/src/utils/types";

export interface HeatmapResponse {
    pixels: mzPixel[];
    min: number;
    max: number;
}

export async function fetchHeatmap(mz: number, range: number): Promise<HeatmapResponse> {
    const response = await apiClient.get<HeatmapResponse>("/api/heatmap", {
        params: {mz, range },
    });

    return response.data;
}

export async function fetchPixels() {
  const res = await apiClient.get<{ x: number; y: number }[]>("/api/pixels");
  return res.data;
}

export async function fetchInfo() {
  const res = await apiClient.get("/api/info");
  return res.data;
}