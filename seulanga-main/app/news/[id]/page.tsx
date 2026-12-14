"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  published: boolean;
  image?: string; // Tambahan: field opsional untuk gambar
}

export default function NewsDetailPage() {
  const params = useParams();
  const [newsItem, setNewsItem] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedNews = localStorage.getItem("company-news");
    if (savedNews) {
      const parsedNews = JSON.parse(savedNews);
      const item = parsedNews.find(
        (news: NewsItem) => news.id === params.id && news.published
      );
      setNewsItem(item || null);
    }
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat berita...</p>
        </div>
      </div>
    );
  }

  if (!newsItem) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  One Seulanga Nusantara
                </h1>
                <p className="text-sm text-gray-600">Innovation & Excellence</p>
              </div>
            </Link>
          </div>
        </header>

        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Berita Tidak Ditemukan
          </h1>
          <p className="text-gray-600 mb-8">
            Berita yang Anda cari tidak tersedia atau telah dihapus.
          </p>
          <Link href="/news">
            <Button className="bg-primary hover:bg-primary/90">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Berita
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <Building2 className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                One Seulanga Nusantara
              </h1>
              <p className="text-sm text-gray-600">Innovation & Excellence</p>
            </div>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Beranda
            </Link>
            <Link href="/about" className="text-primary font-medium">
              Tentang Kami
            </Link>
            <Link
              href="/company"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Struktur
            </Link>

            <Link
              href="/gallery"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Galeri
            </Link>
            <Link
              href="/career"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Karir
            </Link>
            <Link
              href="/news"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Berita
            </Link>
            <Link
              href="/admin"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Admin
            </Link>
            <Button className="bg-primary hover:bg-primary/90">
              Hubungi Kami
            </Button>
          </nav>
        </div>
      </header>

      {/* Tombol kembali */}
      <div className="container mx-auto px-4 py-6">
        <Link href="/news">
          <Button
            variant="ghost"
            className="text-primary hover:text-primary/90"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Berita
          </Button>
        </Link>
      </div>

      {/* Konten berita */}
      <article className="container mx-auto px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <Badge className="bg-blue-100 text-blue-800">
                {newsItem.category}
              </Badge>
              <div className="flex items-center text-sm text-gray-500">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(newsItem.date).toLocaleDateString("id-ID", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {newsItem.title}
            </h1>

            <div className="flex items-center text-gray-600">
              <User className="h-4 w-4 mr-2" />
              <span>Oleh {newsItem.author}</span>
            </div>
          </header>

          {/* Gambar dari data berita */}
          {newsItem.image && (
            <div className="mb-8">
              <img
                src={newsItem.image}
                alt={newsItem.title}
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          )}

          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed">
              {newsItem.content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="mb-6">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <footer className="mt-12 pt-8 border-t">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-500">
                Dipublikasikan pada{" "}
                {new Date(newsItem.date).toLocaleDateString("id-ID")}
              </div>
              <Link href="/news">
                <Button className="bg-primary hover:bg-primary/90">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Kembali ke Berita
                </Button>
              </Link>
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}
