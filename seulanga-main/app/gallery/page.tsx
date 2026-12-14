"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Camera, Settings, Wrench } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: "sales" | "pemasangan" | "inovasi";
  published: boolean;
}

export default function GalleryPage() {
  const [galleries, setGalleries] = useState<GalleryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<
    "all" | "sales" | "pemasangan" | "inovasi"
  >("all");

  useEffect(() => {
    const savedGalleries = localStorage.getItem("company-galleries");
    if (savedGalleries) {
      setGalleries(JSON.parse(savedGalleries));
    } else {
      const defaultGalleries: GalleryItem[] = [
        {
          id: "1",
          title: "Proses pemasangan ",
          description: "proses pemasagan alat",
          imageUrl: "/pemasangan1.jpg",
          category: "pemasangan",
          published: true,
        },
        {
          id: "2",
          title: "Pemasangan Sistem",
          description: "Proses pemasangan sistem",
          imageUrl: "/pemasangan2.jpg",
          category: "pemasangan",
          published: true,
        },
        {
          id: "3",
          title: "Tim sales menawarkan kepada konsumen",
          description: "Diskusi kepada konsumen",
          imageUrl: "/sales.jpg",
          category: "sales",
          published: true,
        },
        {
          id: "4",
          title: "Pelepasan Anak Kerja Praktek",
          description: "Pemberian Plakat",
          imageUrl: "/inovasi1.jpeg",
          category: "inovasi",
          published: true,
        },
      ];
      setGalleries(defaultGalleries);
      localStorage.setItem(
        "company-galleries",
        JSON.stringify(defaultGalleries)
      );
    }
  }, []);

  const filteredGalleries = galleries.filter(
    (gallery) =>
      gallery.published &&
      (activeCategory === "all" || gallery.category === activeCategory)
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-primary" />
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
              <Link
                href="/about"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Tentang Kami
              </Link>
              <Link
                href="/company"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Struktur
              </Link>

              <Link href="/gallery" className="text-primary font-medium">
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
        </div>
      </header>

      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Camera className="h-16 w-16 mx-auto mb-6 text-white/90" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Galeri Perusahaan
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Dokumentasi kegiatan sales dan pemasangan layanan One Seulanga
            Nusantara
          </p>
        </div>
      </section>

      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4">
            <Button
              variant={activeCategory === "all" ? "default" : "outline"}
              onClick={() => setActiveCategory("all")}
              className={
                activeCategory === "all" ? "bg-primary hover:bg-primary/90" : ""
              }
            >
              Semua Galeri
            </Button>
            <Button
              variant={activeCategory === "sales" ? "default" : "outline"}
              onClick={() => setActiveCategory("sales")}
              className={
                activeCategory === "sales"
                  ? "bg-primary hover:bg-primary/90"
                  : ""
              }
            >
              <Settings className="mr-2 h-4 w-4" />
              Sales
            </Button>
            <Button
              variant={activeCategory === "pemasangan" ? "default" : "outline"}
              onClick={() => setActiveCategory("pemasangan")}
              className={
                activeCategory === "pemasangan"
                  ? "bg-primary hover:bg-primary/90"
                  : ""
              }
            >
              <Wrench className="mr-2 h-4 w-4" />
              Pemasangan
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredGalleries.length === 0 ? (
            <div className="text-center py-12">
              <Camera className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Belum Ada Galeri
              </h3>
              <p className="text-gray-500">
                Galeri untuk kategori ini belum tersedia.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredGalleries.map((gallery) => (
                <Card
                  key={gallery.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-64">
                    <Image
                      src={gallery.imageUrl || "/placeholder.svg"}
                      alt={gallery.title}
                      fill
                      className="object-cover relative"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge
                        className={
                          gallery.category === "sales"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }
                      >
                        {gallery.category === "sales" ? "Sales" : "Pemasangan"}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {gallery.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{gallery.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Building2 className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-lg font-bold">One Seulanga Nusantara</h3>
                  <p className="text-sm text-gray-400">
                    Innovation & Excellence
                  </p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Perusahaan swasta yang mengedepankan inovasi dalam memberikan
                layanan terbaik.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Contractor</li>
                <li>Supplier</li>
                <li>Cleaning Service</li>
                <li>Provider</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link
                    href="/company"
                    className="hover:text-white transition-colors"
                  >
                    Struktur
                  </Link>
                </li>

                <li>
                  <Link
                    href="/career"
                    className="hover:text-white transition-colors"
                  >
                    Karir
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>+0641 - 22502</li>
                <li>oneseulanganusantara@yahoo.com</li>
                <li>Aceh, Indonesia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 One Seulanga Nusantara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
