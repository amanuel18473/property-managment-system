import axiosInstance from "@/lib/axios-instance";

export type AdvertisementType = "Property" | "Machinery";

export interface Advertisement {
  id: string;
  itemType: AdvertisementType;
  imageUrls: string[];
  createdAt?: string;
  updatedAt?: string;
}

export const getAdvertisements = async (itemType: AdvertisementType) => {
  try {
    const response = await axiosInstance.get(`/adverts?itemType=${itemType}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching advertisements:", error);
    throw error;
  }
};

export const createAdvertisement = async (
  images: File[],
  itemType: AdvertisementType,
  existingImageUrls: string[] = []
) => {
  try {
    const formData = new FormData();
    images.forEach((image) => {
      formData.append("images", image);
    });
    formData.append("itemType", itemType);
    formData.append("imageUrls", JSON.stringify(existingImageUrls));

    const response = await axiosInstance.post("/adverts", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating advertisement:", error);
    throw error;
  }
};

export const deleteAdvertisement = async (
  itemType: AdvertisementType,
  imageUrlToDelete: string,
  remainingImageUrls: string[]
) => {
  try {
    const formData = new FormData();
    formData.append("itemType", itemType);
    formData.append("imageUrls", JSON.stringify(remainingImageUrls));

    // Log the request data
    console.log('Delete Advertisement Request:', {
      itemType,
      imageUrlToDelete,
      remainingImageUrls,
      formDataEntries: Array.from(formData.entries())
    });

    const response = await axiosInstance.post("/adverts", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    // Log successful response
    console.log('Delete Advertisement Response:', response.data);
    return response.data;
  } catch (error: any) {
    // Log detailed error information
    console.error('Delete Advertisement Error:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
      config: {
        url: error.config?.url,
        method: error.config?.method,
        headers: error.config?.headers,
        data: error.config?.data
      }
    });
    throw error;
  }
}; 