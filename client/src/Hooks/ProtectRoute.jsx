import { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { Mystore } from "../Context/MyStore";

const ProtectRoute = ({ children }) => {
  const { accessToken, authChecked } = useContext(Mystore);
  const location = useLocation();

  if (!authChecked) return null;

  if (!accessToken) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
};

export default ProtectRoute;
