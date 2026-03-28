import { createContext, useState, useEffect } from "react";
import { loadJson } from "../services/api.js";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const storedData = localStorage.getItem("data");

    if (storedData) {
      setData(JSON.parse(storedData));
    } else {
      loadJson().then((data) => {
        setData(data);
        localStorage.setItem("data", JSON.stringify(data));
      });
    }

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  return (
    <DataContext.Provider
      value={{
        data,
        setData,
        userData,
        setUserData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
