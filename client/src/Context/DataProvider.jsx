import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { Mystore } from "./MyStore";

export const DataProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [socket, setSocket] = useState(null);
  const [onlineUserIds, setOnlineUserIds] = useState([]);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const restoreSession = async () => {
      try {
        const refreshResponse = await axios.get("/api/v1/auth/refresh", {
          withCredentials: true,
        });
        const restoredToken = refreshResponse.data.accesstoken;
        if (!restoredToken) throw new Error("Refresh endpoint did not return an access token");

        const meResponse = await axios.get("/api/v1/auth/getme", {
          withCredentials: true,
          headers: { Authorization: `Bearer ${restoredToken}` },
        });

        if (!cancelled) {
          setAccessToken(restoredToken);
          setUser(meResponse.data.data.user);
        }
      } catch {
        if (!cancelled) {
          setAccessToken(null);
          setUser(null);
        }
      } finally {
        if (!cancelled) setAuthChecked(true);
      }
    };

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!accessToken) return;

    const connection = io(
      import.meta.env.VITE_SOCKET_URL || "http://localhost:5999",
      { auth: { token: accessToken }, autoConnect: false },
    );
    let refreshingToken = false;

    connection.on("connect", () => setSocket(connection));
    connection.on("disconnect", () => {
      setSocket((currentSocket) =>
        currentSocket === connection ? null : currentSocket,
      );
      setOnlineUserIds([]);
    });

    connection.on("presence:update", (userIds) => {
      setOnlineUserIds(Array.isArray(userIds) ? userIds : []);
    });

    connection.on("connect_error", async (error) => {
      if (!error.message.toLowerCase().includes("token") || refreshingToken) {
        return;
      }

      refreshingToken = true;
      try {
        const response = await axios.get("/api/v1/auth/refresh", {
          withCredentials: true,
        });
        const newAccessToken = response.data.accesstoken;
        if (!newAccessToken) {
          throw new Error("Refresh endpoint did not return an access token");
        }
        setAccessToken(newAccessToken);
      } catch (refreshError) {
        console.error("Unable to refresh socket authentication:", refreshError);
        setAccessToken(null);
        setUser(null);
      } finally {
        refreshingToken = false;
      }
    });

    connection.connect();

    return () => connection.disconnect();
  }, [accessToken]);

  return (
    <Mystore.Provider
      value={{
        user,
        setUser,
        accessToken,
        setAccessToken,
        conversations,
        setConversations,
        socket,
        onlineUserIds,
        authChecked,
      }}
    >
      {children}
    </Mystore.Provider>
  );
};