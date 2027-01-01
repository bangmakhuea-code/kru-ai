"use client"

import { useState } from "react"
import { useChatbot } from "@/hooks/use-chatbot"
import { SplashScreen } from "@/components/splash-screen"
import { Header } from "@/components/header"
import { BottomNav, type KruTabId } from "@/components/kru/bottom-nav"
import { AgentView } from "@/components/kru/agent-view"
import { DashboardView } from "@/components/kru/dashboard-view"
import { CbtView } from "@/components/kru/cbt-view"
import { CareView } from "@/components/kru/care-view"

export default function ChatBot() {
  const {
    messages,
    input,
    isLoading,
    isAuthenticated,
    sendMessage,
    handleKeyPress,
    handleInputChange,
  } = useChatbot()

  const [tab, setTab] = useState<KruTabId>("agent")

  return (
    <>
      <SplashScreen />

      <div className="relative min-h-screen deep-purple-bg overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
          <div className="absolute top-10 left-1/4 w-80 h-80 bg-secondary/8 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/8 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 flex flex-col pb-28">
          <Header isAuthenticated={isAuthenticated} />

          <main className="w-full max-w-md mx-auto px-3 sm:px-4 pt-2">
            {tab === "agent" && (
              <AgentView
                messages={messages}
                input={input}
                isLoading={isLoading}
                sendMessage={sendMessage}
                handleKeyPress={handleKeyPress}
                handleInputChange={handleInputChange}
              />
            )}
            {tab === "dashboard" && <DashboardView />}
            {tab === "cbt" && <CbtView />}
            {tab === "care" && <CareView />}
          </main>
        </div>

        <BottomNav active={tab} onChange={setTab} />
      </div>
    </>
  )
}
