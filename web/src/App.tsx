import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import HomePage from "./pages/HomePage";
import PlayPage from "./pages/PlayPage";
import GamePage from "./pages/GamePage";
import LessonsPage from "./pages/LessonsPage";
import StatsPage from "./pages/StatsPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  return <Routes><Route element={<AppLayout />}>
    <Route index element={<HomePage />} />
    <Route path="/play" element={<PlayPage />} />
    <Route path="/game" element={<GamePage />} />
    <Route path="/lessons" element={<LessonsPage />} />
    <Route path="/stats" element={<StatsPage />} />
    <Route path="/leaderboard" element={<LeaderboardPage />} />
    <Route path="/settings" element={<SettingsPage />} />
    <Route path="/profile" element={<ProfilePage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes>;
}