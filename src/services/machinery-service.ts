import axiosInstance from "@/lib/axios-instance";
import { MachineryFormData } from "@/lib/validation/machinery-validation";
import {
  MachineryResponse,
  MachineryItem,
  MachineryResponseById,
} from "@/types/machinery.type";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";

// ** ==== fetch all machineries ==== */

type MachineryFilters = Partial<Record<SearchFiltersParam, string>>;



export const getAllMachineryWithoutCategory = async ({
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

  return res.data;
};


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
  let url = "/categories/machineries";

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
  console.log("------"+JSON.stringify(res.data))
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
  console.log("machinery data", data);

  const formData = changeToFormData(data);
  console.log("formData", formData);

  // POST request
  const res = await axiosInstance.post("/machinery", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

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

  const res = await axiosInstance.patch(`/machinery/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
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

  // if (Array.isArray(data.imageUrls)) {
  //   data.imageUrls.forEach((image) => {
  //     if (image) formData.append("imageUrls", JSON.stringify(image));
  //   });
  // }

  formData.append("imageUrls", JSON.stringify(data.imageUrls));

  // formData.append("imageUrls", JSON.stringify(data.imageUrls ?? []));

  formData.append("batch", JSON.stringify(data.batch));

  formData.append("manufacturer", JSON.stringify(data.manufacturer));

  formData.append("specification", JSON.stringify(data.specification));

  formData.append("address", JSON.stringify(data.address));

  return formData;
};
