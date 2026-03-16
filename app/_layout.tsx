import { Redirect, Stack, useSegments } from "expo-router";
import { createContext, useContext, useState, ReactNode } from "react";
import { ConvexProvider } from "convex/react";
import convex from "../constants/convex";

type User = {
  _id: string;
  username: string;
  email: string;
  password: string;
  status: number;
  name: string;
  weeklyMenu: string;
  feedback: string;
};

type UserContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
};

export const UserContext = createContext<UserContextType | null>(null);

function RootLayout() {
  const userContext = useContext(UserContext);
  const segments = useSegments();

  if (!userContext) return null;

  const inAuthScreen = segments[0] === "login";

  if (!userContext.user && !inAuthScreen) {
    return <Redirect href="/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="UNKLAB_CAFETERIA_SYSTEM" />
    </Stack>
  );
}

function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export default function Layout() {
  return (
    <ConvexProvider client={convex}>
      <UserProvider>
        <RootLayout />
      </UserProvider>
    </ConvexProvider>
  );
}