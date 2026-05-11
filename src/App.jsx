import { Routes, Route, useLocation } from "react-router-dom";
import { SiteHeader } from "./components/SiteHeader.jsx";
import { ThemeApplier } from "./components/ThemeApplier.jsx";
import HomePage from "./pages/HomePage.jsx";
import TrayectoriaPage from "./pages/TrayectoriaPage.jsx";
import VideosPage from "./pages/VideosPage.jsx";
import PrensaPage from "./pages/PrensaPage.jsx";
import ContactoPage from "./pages/ContactoPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      <ThemeApplier />
      {!isAdmin && <SiteHeader />}
      <Routes>
        <Route path="/"           element={<HomePage />} />
        <Route path="/trayectoria" element={<TrayectoriaPage />} />
        <Route path="/videos"     element={<VideosPage />} />
        <Route path="/prensa"     element={<PrensaPage />} />
        <Route path="/contacto"   element={<ContactoPage />} />
        <Route path="/admin"      element={<AdminPage />} />
        <Route path="*"           element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
