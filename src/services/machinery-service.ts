// services/machineryService.ts

import { MachineryFormData } from "@/lib/validation/machinery-validation";
import {
  MachineryResponse,
  MachineryItem,
  MachineryResponseById,
} from "@/types/machinery.type";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import axios from "axios";

export const axiosMachineryInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_MACHINERY,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ** ==== fetch all machineries ==== */

type MachineryFilters = Partial<Record<SearchFiltersParam, string>>;

export const getAllMachinery = async ({
  categoryId,
  subcategory,
  filters,
}: {
  categoryId?: string;
  subcategory?: { id: string; name: string }[];
  filters?: MachineryFilters;
}): Promise<MachineryResponse> => {
  // Base URL for fetching all machineries
  let url = "/machinery/machineries";

  if (categoryId) {
    url = `/machinery/categorized/${categoryId}`;
  }

  const res = await axiosMachineryInstance.get(url, {
    params: {
      ...filters,
      subcategoryIds: subcategory?.map((s) => s.id).join(","),
    },
  });

  return res.data;
};

// ** ==== fetch a single machinery ==== */
export const getMachineryById = async (
  id: string
): Promise<MachineryResponseById> => {
  const res = await axiosMachineryInstance.get(`/machinery/${id}`);
  console.log("fetched machinery by id", res);
  return res.data;
};

// ** ==== create a new machinery ==== */
export const createMachinery = async ({
  data,
  image,
}: {
  data: MachineryFormData;
  image: File[];
}): Promise<MachineryItem> => {
  const res = await axiosMachineryInstance.post(
    "/machinery/machinery",
    { data, image },
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return res.data;
};

// ** ==== update a machinery ==== */
export const updateMachinery = async ({
  id,
  data,
}: {
  id: string;
  data: Partial<MachineryFormData>;
}): Promise<MachineryItem> => {
  const res = await axiosMachineryInstance.put(`/machinery/${id}`, data);
  return res.data;
};

// ** ==== delete a machinery ==== */
export const deleteMachinery = async ({
  id,
}: {
  id: string;
}): Promise<void> => {
  const res = await axiosMachineryInstance.delete(`/machinery/${id}`);
  return res.data;
};
