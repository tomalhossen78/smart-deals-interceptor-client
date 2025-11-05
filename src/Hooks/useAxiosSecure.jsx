import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const instance = axios.create({
  baseURL: "https://smart-deals-server-part2.vercel.app",
});

const useAxiosSecure = () => {
  const { user, signOutUser } = useAuth();
  const navigate = useNavigate();

  //   req intercepter
  // set token header for all the api call using axiossecure hook
  useEffect(() => {
    const requestInterceptor = instance.interceptors.request.use((config) => {
      // console.log(config);
      const token = user.accessToken;
      console.log(token);
      if (token) {
        config.headers.authorization = `Bearer ${token}`;
      }
      return config;
    });
    //respone intercepter
    const responeInercepter = instance.interceptors.response.use(
      (res) => {
        return res;
      },
      (err) => {
        // console.log(error);
        const status = err.status;
        if (status === 401 || status === 403) {
          console.log("logout out the user");
          signOutUser().then(() => {
            //navigate user to the loagin page
            navigate("/register");
          });
        }
      }
    );
    return () => {
      instance.interceptors.request.eject(requestInterceptor);
      instance.interceptors.request.eject(responeInercepter);
    };
  }, [user, signOutUser, navigate]);
  return instance;
};

export default useAxiosSecure;
