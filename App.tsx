import {
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_600SemiBold,
  Roboto_700Bold,
  Roboto_800ExtraBold,
} from "@expo-google-fonts/roboto";
import { NavigationContainer } from "@react-navigation/native";
import * as Font from "expo-font";
import * as SecureStore from "expo-secure-store";
import * as SplashScreen from "expo-splash-screen";
import { Fragment, useCallback, useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainProvider from "./providers/MainProvider";
import { ToastProvider } from "./providers/ToastProvider";
import Login from "./screens/auth/Login";
import MainNavigation from "./navigations/MainNavigation";
import Register from "./screens/auth/Register";
import Onboarding from "./screens/Onboarding";
import Feed from "./screens/main-navigation/Feed";
import CreatePost from "./screens/main-navigation/CreatePost";
import Profile from "./screens/main-navigation/Profile";
import { Convex } from "./providers/Convex";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [ready, setReady] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLogin, setIsLogin] = useState<boolean>(false);

  SplashScreen.preventAutoHideAsync();

  const [fontsLoaded] = Font.useFonts({
    regular: Roboto_400Regular,
    medium: Roboto_500Medium,
    "semi-bold": Roboto_600SemiBold,
    bold: Roboto_700Bold,
    "extra-bold": Roboto_800ExtraBold,
  });

  const loadResources = useCallback(async () => {
    try {
      const savedUser = await SecureStore.getItemAsync("user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        setIsLogin(true);
      }
    } catch (e) {
      console.error("Failed to load user:", e);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  useEffect(() => {
    if (fontsLoaded && ready) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, ready]);

  if (!fontsLoaded || !ready) {
    return null;
  }

  return (
    <ToastProvider>
      <Convex>
        <MainProvider
          user={user}
          setUser={setUser}
          isLogin={isLogin}
          setIsLogin={setIsLogin}
        >
          <NavigationContainer>
            <Stack.Navigator>
              {!isLogin ? (
                <Fragment>
                  <Stack.Screen
                    name="on_boarding"
                    component={Onboarding}
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="login"
                    component={Login}
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="register"
                    component={Register}
                    options={{
                      headerShown: false,
                    }}
                  />
                </Fragment>
              ) : (
                <Fragment>
                  <Stack.Screen
                    name="main_navigation"
                    component={MainNavigation}
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="feed"
                    component={Feed}
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="create_post"
                    component={CreatePost}
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="profile"
                    component={Profile}
                    options={{
                      headerShown: false,
                    }}
                  />
                </Fragment>
              )}
            </Stack.Navigator>
          </NavigationContainer>
        </MainProvider>
      </Convex>
    </ToastProvider>
  );
}
