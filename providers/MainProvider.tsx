import { createContext, useContext } from "react";

const MainContext = createContext<MainContextType | null>(null);

type MainProviderProps = {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  children: React.ReactNode;
  isLogin: boolean;
  setIsLogin: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function MainProvider({
  children,
  user,
  setUser,
  isLogin,
  setIsLogin,
}: MainProviderProps) {
  const value = { user, setUser, isLogin, setIsLogin };
  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
}

export const useMainContext = () => {
  const context = useContext(MainContext);

  if (!context)
    throw new Error("useMainContext must be used within a MainProvider");

  return context;
};
