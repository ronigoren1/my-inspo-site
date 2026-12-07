// Which web address shows which page.
import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { AboutPage } from "@/pages/AboutPage";
import { ArchitecturePage } from "@/pages/ArchitecturePage";
import { ArtPage } from "@/pages/ArtPage";
import { BlogPage } from "@/pages/BlogPage";
import { BooksPage } from "@/pages/BooksPage";
import { BlogPostPage } from "@/pages/BlogPostPage";
import { CitiesPage } from "@/pages/CitiesPage";
import { CityPage } from "@/pages/CityPage";
import { ContactPage } from "@/pages/ContactPage";
import { CinemaPage } from "@/pages/CinemaPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { StylePage } from "@/pages/StylePage";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/cities" element={<CitiesPage />} />
        <Route path="/cities/:slug" element={<CityPage />} />
        <Route path="/architecture" element={<ArchitecturePage />} />
        <Route path="/style" element={<StylePage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/art" element={<ArtPage />} />
        <Route path="/cinema" element={<CinemaPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
