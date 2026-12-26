import { createContext, useState } from "react";

export const Mystore = createContext();
export const DataProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  return (
    <Mystore.Provider value={{ user, setUser, accessToken, setAccessToken }}>
      {children}
    </Mystore.Provider>
  );
};
