import { axiosInstanceWithAuth } from "@/lib/axios-instance";
import { useRefreshToken } from "./useRefreshToken";
import AuthContext from "@/context/auth-provider";
import { useContext, useEffect } from "react";

const useAxiosWithAuth = () => {
  const refresh = useRefreshToken();
  const { accessToken } = useContext(AuthContext);

  useEffect(() => {
    const requestInterceptor = axiosInstanceWithAuth.interceptors.request.use(
      (config) => {
        if (!config.headers["Authorization"]) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axiosInstanceWithAuth.interceptors.response.use(
      (response) => response,
      async (error) => {
        const prevRequest = error.config;
        if (error.response.status === 401 && !prevRequest?.sent) {
          prevRequest.sent = true;
          const accessToken = await refresh();
          prevRequest.headers.Authorization = `Bearer ${accessToken}`;

          return axiosInstanceWithAuth(prevRequest);
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosInstanceWithAuth.interceptors.request.eject(requestInterceptor);
      axiosInstanceWithAuth.interceptors.response.eject(responseInterceptor);
    };
  }, [refresh]);

  return axiosInstanceWithAuth;
};

export default useAxiosWithAuth;
