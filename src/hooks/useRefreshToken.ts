import { axiosInstanceWithAuth } from "@/lib/axios-instance";
import { useAuthContext } from "@/context/auth-provider";

export const useRefreshToken = () => {
  const { setAccessToken } = useAuthContext();

  const refresh = async () => {
    const response = await axiosInstanceWithAuth.get("/auths/refresh", {
      withCredentials: true,
    });

    const { accessToken } = response.data;

    if (accessToken) {
      setAccessToken(accessToken);
    }

    return accessToken;
  };

  return refresh;
};
