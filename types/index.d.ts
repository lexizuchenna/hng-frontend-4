export {};

declare global {
  type ToastContextType = {
    showToast: (
      message: string,
      type?: "info" | "error" | "success" | "warning"
    ) => void;
  };

  type User = {
    name: string;
    id: string;
    email: string;
  };

  type MainContextType = {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    isLogin: boolean;
    setIsLogin: React.Dispatch<React.SetStateAction<boolean>>;
  };
}
