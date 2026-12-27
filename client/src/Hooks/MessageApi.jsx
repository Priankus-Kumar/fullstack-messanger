import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Mystore } from "../Context/MyStore";

export function InboxHook() {
  const { accessToken, setConversations, setAccessToken, setUser } =
    useContext(Mystore);
  const [users, setUsers] = useState([]);

  const refreshAccessToken = async () => {
    const res = await axios.get("/api/v1/auth/refresh", {
      withCredentials: true,
    });
    const token = res.data.accesstoken;

    if (!token) {
      throw new Error("Refresh endpoint did not return an access token");
    }

    setAccessToken(token);
    return token;
  };

  const requestWithAuth = async (
    path,
    config = {},
    currentToken = accessToken,
  ) => {
    let token = currentToken || (await refreshAccessToken());

    try {
      return await axios({
        ...config,
        url: path,
        baseURL: "/api/v1",
        withCredentials: true,
        headers: {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      if (error.response?.status !== 401) {
        throw error;
      }

      token = await refreshAccessToken();
      return await axios({
        ...config,
        url: path,
        baseURL: "/api/v1",
        withCredentials: true,
        headers: {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        },
      });
    }
  };

  const getCurrentUser = async (token) => {
    const res = await requestWithAuth("/auth/getme", {}, token);
    setUser(res.data.data.user);
    return res.data.data.user;
  };

  const getAllUser = async (token = accessToken) => {
    const res = await requestWithAuth("/message/user", {}, token);
    return Array.isArray(res.data.data) ? res.data.data : [];
  };

  const getconversation = async (token = accessToken) => {
    const res = await requestWithAuth("/message/conversation", {}, token);
    return res.data.data;
  };

  const getMessage = async (userId, token = accessToken) => {
    const res = await requestWithAuth(`/message/${userId}`, {}, token);
    return res.data.data;
  };

  const sendMessageApi = async (userId, formData, token = accessToken) => {
    const res = await requestWithAuth(
      `/message/send/${userId}`,
      { method: "POST", data: formData },
      token,
    );
    return res.data.data;
  };

  useEffect(() => {
    const fetchInbox = async () => {
      try {
        const token = accessToken || (await refreshAccessToken());
        await getCurrentUser(token);

        const conversationData = await getconversation(token);
        setConversations(
          Array.isArray(conversationData) ? conversationData : [],
        );

        const userData = await getAllUser(token);
        setUsers(userData);
      } catch (error) {
        console.error("Unable to load inbox:", error);
        setAccessToken(null);
        setUser(null);
        setConversations([]);
        setUsers([]);
      }
    };

    fetchInbox();
  }, []);

  return {
    users,
    getCurrentUser,
    getAllUser,
    getconversation,
    getMessage,
    sendMessageApi,
  };
}
