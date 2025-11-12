import { createContext, useContext } from "react";
import { useToast } from "./ToastProvider";
import { extractConvexError } from "@/utils";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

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
  const { showToast } = useToast();

  const createUser = useMutation(api.users.createUser);

  const handleSignup = async (
    formData: SignUpProps["formData"],
    setLoading: SignUpProps["setLoading"]
  ) => {
    try {
      const { name, email, password, confirm_password } = formData;
      if (!name || !email || !password || !confirm_password) {
        showToast("All fields are required", "error");
        return;
      }

      if (password !== confirm_password) {
        showToast("Passwords do not match, try again", "error");
        return;
      }

      setLoading(true);

      await createUser({ name, email, password });
    } catch (error: any) {
      console.log("error: ", error.message);
      showToast(extractConvexError(error), "error");
    } finally {
      setLoading(false);
    }
  };
  const value = { user, setUser, isLogin, setIsLogin, handleSignup };
  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
}

export const useMainContext = () => {
  const context = useContext(MainContext);

  if (!context)
    throw new Error("useMainContext must be used within a MainProvider");

  return context;
};
