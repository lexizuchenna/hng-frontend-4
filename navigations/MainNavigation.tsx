import { COLORS } from "@/constants";
import CreatePost from "@/screens/main-navigation/CreatePost";
import Feed from "@/screens/main-navigation/Feed";
import Profile from "@/screens/main-navigation/Profile";
import { Feather } from "@expo/vector-icons";
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import { Fragment } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Tab = createBottomTabNavigator();

export default function MainNavigation({ route }: { route: any }) {
  const tabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => (
    <View
      style={{
        backgroundColor: COLORS.secondaryText,
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingBottom: 15,
        paddingTop: 10,
        position: "absolute",
        right: 0,
        left: 0,
        bottom: 0,
        // borderTopRightRadius: 20,
        // borderTopLeftRadius: 20,
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];

        const focused = state.index === index;
        const Icon =
          options.tabBarIcon &&
          options.tabBarIcon({ focused, color: COLORS.primaryBg, size: 35 });

        const screenName = route.name as MainScreens;

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(screenName)}
            style={{
              alignItems: "center",
              justifyContent: "center",
              height: 50,
            }}
          >
            {Icon}
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <Tab.Navigator
      initialRouteName="feed"
      screenOptions={{
        tabBarHideOnKeyboard: true,
      }}
      tabBar={tabBar}
      backBehavior="history"
    >
      <Tab.Screen
        name="feed"
        component={Feed}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Feather
                name="home"
                color={focused ? COLORS.primaryBg : "#ffffff"}
                size={30}
              />
            );
          },
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="create_post"
        component={CreatePost}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Feather
                name="send"
                color={focused ? COLORS.primaryBg : "#ffffff"}
                size={30}
              />
            );
          },
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="profile"
        component={Profile}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Feather
                name="user"
                color={focused ? COLORS.primaryBg : "#ffffff"}
                size={30}
              />
            );
          },
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}
