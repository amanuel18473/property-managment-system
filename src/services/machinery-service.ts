import axiosInstance from "@/lib/axios-instance";
import { MachineryFormData } from "@/lib/validation/machinery-validation";
import {
  MachineryResponse,
  MachineryItem,
  MachineryResponseById,
} from "@/types/machinery.type";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import axios from "axios";

// ** ==== fetch all machineries ==== */

// export const axiosInstance = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_MACHINERY,
//   withCredentials: true,
//   headers: {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//   },
// });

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
  let url = "/machineries";

  if (categoryId) {
    url = `/machineries/${categoryId}`;
  }

  console.log("Fetching machineries with search:", search);
  const rawParams = {
    ...filters,
    subcategoryIds: subcategory?.map((s) => s.id).join(","),
    page,
    limit,
    search,
  };

  const params = Object.fromEntries(
    Object.entries(rawParams).filter(
      ([, value]) => value !== undefined && value !== null && value !== ""
    )
  );

  const res = await axiosInstance.get(url, {
    params,
  });

  console.log("res", res);
  return res.data;
};

// ** ==== fetch a single machinery ==== */
export const getMachineryById = async (
  id: string
): Promise<MachineryResponseById> => {
  const res = await axiosInstance.get(`/machinery/${id}`);
  return res.data;
};

// ** ==== create a new machinery ==== */
export const createMachinery = async ({
  data,
}: {
  data: MachineryFormData;
}): Promise<MachineryItem> => {
  const formData = changeToFormData(data);

  console.log("form data", formData);

  // POST request
  const res = await axios.post(
    process.env.NEXT_PUBLIC_API_MACHINERY + "/machinery",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  console.log(res);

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

  const res = await axios.patch(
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
  const res = await axiosInstance.delete(`/machinery/${id}`);
  return res.data;
};

//***==== formating the data ====== */
const changeToFormData = (data: MachineryFormData) => {
  const formData = new FormData();

  formData.append("name", data.name);
  formData.append("brand", data.brand ?? "");
  formData.append("model", data.model ?? "");
  formData.append("price", data.price.toString());
  formData.append("quantity", data.quantity.toString());
  formData.append("condition", data.condition);
  formData.append("videoUrl", data.videoUrl ?? "");
  formData.append("description", data.description ?? "");
  formData.append("availabilityType", data.availabilityType);
  formData.append("status", data.status);

  formData.append("category", data.category);
  formData.append("subcategory", data.subcategory);

  if (Array.isArray(data.images)) {
    data.images.forEach((image) => {
      if (image) formData.append("images", image);
    });
  }

  formData.append("imageUrls", JSON.stringify(data.imageUrls ?? []));

  formData.append("batch", JSON.stringify(data.batch));

  formData.append("manufacturer", JSON.stringify(data.manufacturer));

  formData.append("specification", JSON.stringify(data.specification));

  formData.append("address", JSON.stringify(data.address));

  return formData;
};
