
import React, { createContext, useContext, useState } from 'react';

export const LoginUserContext = createContext();

export const useLoginUser = () => useContext(LoginUserContext);

export const LoginUserProvider = ({ children }) => {
  const [loginUser, setLoginUser] = useState(null);

  return (
    <LoginUserContext.Provider value={{ loginUser, setLoginUser }}>
      {children}
    </LoginUserContext.Provider>
  );
};
