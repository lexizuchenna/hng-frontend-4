import { NativeStackNavigationProp } from "@react-navigation/native-stack";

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
    handleSignup: (
      formData: SignUpProps["formData"],
      setLoading: SignUpProps["setLoading"]
    ) => void;
  };

  type RootStackParamList = {
    on_boarding: undefined;
    login: undefined;
    register: undefined;
    main_navigation: undefined;
    feed: undefined;
    create_post: undefined;
    profile: undefined;
  };

  type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

  type MainScreens = "feed" | "create-post" | "profile";

  type Post = {
    user: User;
    media: {
      photo?: string;
    };
    caption: string;
    description?: string;
    created_at: string;
  };

  type CreateUserForm = {
    name: string;
    email: string;
    password: string;
    confirm_password: string;
  };

  type SignUpProps = {
    formData: CreateUserForm;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  };
}
