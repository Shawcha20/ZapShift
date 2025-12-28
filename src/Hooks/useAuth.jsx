import React, { useContext } from "react";
import AuthContext from "../Context/AuthContext/AuthContext";

export default function useAuth() {
  const authInfo = useContext(AuthContext);
  return authInfo;
}
