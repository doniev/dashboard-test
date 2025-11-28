import { QueryClient } from "@tanstack/react-query"
import axios from "axios"
import { API } from "../constants/api-endpoints"
import { BASE_URL } from "../constants/base-url"
import { LS } from "../constants/localstorage-keys"
import { getAccessToken, getRefreshToken } from "../utils/get-token"
import { setAccessToken } from "../utils/set-token"

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    formSerializer: {
        indexes: null,
    },
    paramsSerializer: {
        indexes: null,
    },
    // withCredentials: true,
})

export function setupAxiosInterceptors(_queryClient: QueryClient) {
    // Add a request interceptor
    axiosInstance.interceptors.request.use(
        function (config) {
            const token = getAccessToken()
            if (token) {
                config.headers.Authorization = `Bearer ${token}`
            }
            return config
        },
        function (error) {
            return Promise.reject(error)
        },
    )

    // Add a response interceptor
    axiosInstance.interceptors.response.use(
        function (response) {
            return response
        },
        async function (error) {
            const originalRequest = error.config
            const status = error.response?.status

            if (status === 401 && !originalRequest._retry) {
                originalRequest._retry = true
                try {
                    const refresh = getRefreshToken()
                    if (refresh) {
                        const refreshResponse = await axios.post(
                            BASE_URL +
                                "/" +
                                API.ADMIN.AUTH.REFRESH_TOKEN.INDEX +
                                "/",
                            {
                                refresh,
                            },
                        )
                        const access: string = refreshResponse?.data?.access
                        if (access) {
                            setAccessToken(access)
                            // Retry the original request
                            originalRequest.headers.Authorization = `Bearer ${access}`
                            return axiosInstance(originalRequest)
                        }
                    } else {
                        if (typeof window !== "undefined") {
                            location.href = "/login"
                        }
                    }
                } catch (refreshError) {
                    location.href = "/login"
                    localStorage.removeItem(LS.USER_ACCESS)
                    localStorage.removeItem(LS.USER_REFRESH)
                    return Promise.reject(refreshError)
                }
            }

            // if (status === 403) {
            //     if (!originalRequest._403retry) {
            //         originalRequest._403retry = true
            //         // Invalidate and wait for refetch to complete
            //         await queryClient.invalidateQueries({
            //             queryKey: [GET_ME],
            //         })

            //         // Wait a small delay to ensure the query is refetched
            //         await new Promise((resolve) => setTimeout(resolve, 100))
            //         return axiosInstance(originalRequest)
            //     }
            // }
            return Promise.reject(error)
        },
    )
}

export default axiosInstance
