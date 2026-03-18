import { Outlet } from "react-router";
import { TestPilotBanner } from "../components/TestPilotBanner";
import { LiveChat } from "../components/LiveChat";
import { AuthProvider } from "../context/AuthContext";
import { SubscriptionProvider } from "../contexts/SubscriptionContext";
import { useState, useEffect } from "react";

export function RootLayout() {
  const [userInfo, setUserInfo] = useState<{ email?: string; name?: string }>({});

  useEffect(() => {
    // Get user info from session if logged in
    const sessionStr = localStorage.getItem("session");
    if (sessionStr) {
      try {
        const session = JSON.parse(sessionStr);
        setUserInfo({
          email: session.user?.email,
          name: session.user?.user_metadata?.name,
        });
      } catch (error) {
        console.error("Error parsing session:", error);
      }
    }
  }, []);

  return (
    <AuthProvider>
      <SubscriptionProvider>
        <div className="min-h-screen bg-[#F8FAFC]">
          <Outlet />
          <TestPilotBanner />
          <LiveChat userEmail={userInfo.email} userName={userInfo.name} />
        </div>
      </SubscriptionProvider>
    </AuthProvider>
  );
}