import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import Shell from "./components/Shell"
import Home from "./pages/Home"
import Analyzer from "./pages/Analyzer"
import Chat from "./pages/Chat"
import Resources from "./pages/Resources"
import About from "./pages/About"

export default function App() {
  const location = useLocation()
  return (
    <Shell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/analyze" element={<Analyzer />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Shell>
  )
}
