import { createContext, useState } from "react";

export const Mystore = createContext();
export const DataProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [conversations, setConversations] = useState([]);

  return (
    <Mystore.Provider
      value={{
        user,
        setUser,
        accessToken,
        setAccessToken,
        conversations,
        setConversations,
      }}
    >
      {children}
    </Mystore.Provider>
  );
};
