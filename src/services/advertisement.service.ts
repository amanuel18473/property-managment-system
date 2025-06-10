import axiosInstance from "@/lib/axios-instance";
import axios from "axios";

export type AdvertisementType = "Property" | "Machinery";

export interface AdvertisementImage {
  url: string;
  publicId: string;
  _id?: string;
  id?: string;
}

export interface Advertisement {
  id: string;
  itemType: AdvertisementType;
  imageUrls: AdvertisementImage[];
  createdAt?: string;
  updatedAt?: string;
}

const handleApiError = (error: unknown): never => {
  if (axios.isAxiosError(error)) {
    console.error("API Error Details:", {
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

    // Handle network errors
    if (!error.response && !error.request) {
      throw new Error("Network error. Please check your internet connection.");
    }

    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    if (error.response) {
      throw new Error(
        error.response.data?.message || "Server error. Please try again."
      );
    }
    if (error.request) {
      throw new Error("No response from server. Please check your connection.");
    }
    throw new Error(`Request setup failed: ${error.message}`);
  }
  throw error;
};

export const getAdvertisements = async (itemType: AdvertisementType) => {
  try {
    const response = await axiosInstance.get(`/adverts?itemType=${itemType}`);
    
    // Check if response has the expected structure
    if (!response.data) {
      return {
        success: true,
        data: {
          id: "",
          itemType,
          imageUrls: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        message: "No advertisements found"
      };
    }

    // Transform the response data
    const data = response.data.data;
    return {
      success: true,
      data: {
        id: data?.id || data?._id || "",
        itemType: data?.itemType || itemType,
        imageUrls: Array.isArray(data?.imageUrls) 
          ? data.imageUrls.map((img: any) => ({
              url: img.url,
              publicId: img.publicId,
              _id: img._id,
              id: img.id
            }))
          : [],
        createdAt: data?.createdAt || new Date().toISOString(),
        updatedAt: data?.updatedAt || new Date().toISOString()
      },
      message: response.data.message || "Advertisements retrieved successfully"
    };
  } catch (error) {
    console.error("Error fetching advertisements:", error);
    return handleApiError(error);
  }
};

export const createAdvertisement = async (
  images: File[],
  itemType: AdvertisementType,
  existingImageUrls: string[] = []
) => {
  try {
    const formData = new FormData();
    
    // Handle images - ensure it's a proper array and contains File instances
    if (Array.isArray(images)) {
      images.forEach((image) => {
        if (image instanceof File) {
          formData.append("images", image);
        }
      });
    }

    formData.append("itemType", itemType);

    // Transform existing image URLs to objects without _id field
    if (Array.isArray(existingImageUrls) && existingImageUrls.length > 0) {
      const imageObjects = existingImageUrls.map(url => ({
        url,
        publicId: url.split('/').pop()?.split('.')[0] || ''
      }));
      formData.append("imageUrls", JSON.stringify(imageObjects));
    } else {
      // If no existing images, send an empty array
      formData.append("imageUrls", JSON.stringify([]));
    }

    // Log the request data for debugging
    console.log('Create Advertisement Request:', {
      itemType,
      imageCount: images.length,
      existingImageCount: existingImageUrls.length,
      formDataEntries: Array.from(formData.entries()).map(([key, value]) => {
        if (value instanceof File) {
          return [key, `File: ${value.name}`];
        }
        return [key, value];
      })
    });

    const response = await axiosInstance.post("/adverts", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    // Log successful response
    console.log('Create Advertisement Response:', response.data);
    return response.data;
  } catch (error) {
    console.error("Error creating advertisement:", error);
    return handleApiError(error);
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
    
    // Transform remaining image URLs to objects with url and publicId
    const imageObjects = remainingImageUrls.map(url => ({
      url,
      publicId: url.split('/').pop()?.split('.')[0] || ''
    }));
    formData.append("imageUrls", JSON.stringify(imageObjects));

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
  } catch (error) {
    console.error("Error deleting advertisement:", error);
    return handleApiError(error);
  }
}; 