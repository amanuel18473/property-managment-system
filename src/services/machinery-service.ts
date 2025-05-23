"use server";

import axiosInstance from "@/lib/axios-instance";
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
    "Content-Type": "multipart/form-data",
  },
});

// ** ==== fetch all machineries ==== */

type MachineryFilters = Partial<Record<SearchFiltersParam, string>>;

export const getAllMachinery = async ({
  categoryId,
  subcategory,
  filters,
  limit,
  page,
  search,
}: {
  categoryId?: string;
  subcategory?: { id: string; name: string }[];
  filters?: MachineryFilters;
  limit?: number;
  page?: number;
  search?: string;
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
      page,
      limit,
      search,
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
}: {
  data: MachineryFormData;
}): Promise<MachineryItem> => {
  const formData = changeToFormData(data);

  // POST request
  const res = await axios.post(
    process.env.NEXT_PUBLIC_API_MACHINERY + "/machinery/machinery",
    formData,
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
  const formData = changeToFormData(data as MachineryFormData);
  console.log("form data", formData);
  const res = await axios.put(
    process.env.NEXT_PUBLIC_API_MACHINERY + `/machinery/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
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

//***==== formating the data ====== */
const changeToFormData = (data: MachineryFormData) => {
  const formData = new FormData();

  formData.append("name", data.name ?? "");
  formData.append("brand", data.brand ?? "");
  formData.append("model", data.model ?? "");
  formData.append("price", data.price.toString());
  formData.append("quantity", data.quantity?.toString() ?? "1");
  formData.append("condition", data.condition ?? "");
  formData.append("videoUrl", data.videoUrl ?? "");
  formData.append("description", data.description ?? "");
  formData.append("availabilityType", data.availabilityType ?? "");
  formData.append("status", data.status ?? "");
  formData.append("location", data.location ?? "");
  formData.append("categoryId", data.categoryId ?? "");
  formData.append("subCategoryId", data.subCategoryId ?? "");

  if (Array.isArray(data.images)) {
    data.images.forEach((image) => {
      if (image) formData.append("images", image);
    });
  }

  formData.append("imageUrls", JSON.stringify(data.imageUrls ?? [""]));

  formData.append("batch", JSON.stringify(data.batch));
  formData.append("manufacturer", JSON.stringify(data.manufacturer));
  formData.append("specification", JSON.stringify(data.specification));

  return formData;
};
