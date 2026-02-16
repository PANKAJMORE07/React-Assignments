import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const storedUser = localStorage.getItem("user");

    console.log(storedUser);
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);

  }, []);


  const signup = (email, password, role = "user") => {

    const newUser = {
      id: Date.now(),
      email,
      password,
      role
    };

    localStorage.setItem("user", JSON.stringify(newUser));

    localStorage.setItem("token", "fake-jwt-token");

    console.log("signup user : ", newUser);
    setUser(newUser);
  };


  const login = (email, password) => {

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (
    storedUser &&
    storedUser.email === email &&
    storedUser.password === password
  ) {

    localStorage.setItem("token", "fake-jwt-token");
    
    console.log("at login time: ",storedUser)
    setUser(storedUser);

    return true;

  }

  return false;
};

const logout = () => {

  localStorage.removeItem("token");

  setUser(null);
};

  return (
    <AuthContext.Provider value={{
        user,
        loading,
        signup,
        login,
        logout
     }}>
      {children}
    </AuthContext.Provider>
  );
};
