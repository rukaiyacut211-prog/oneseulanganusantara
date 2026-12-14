"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Briefcase } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface CareerItem {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "full-time" | "part-time" | "contract";
  description: string;
  requirements: string[];
  benefits: string[];
  salary: string;
  deadline: string;
  published: boolean;
  flyer?: string;
}

export default function CareerPage() {
  const [careers, setCareers] = useState<CareerItem[]>([]);

  useEffect(() => {
    const savedCareers = localStorage.getItem("company-careers");
    if (savedCareers) {
      setCareers(JSON.parse(savedCareers));
    } else {
      const defaultCareers: CareerItem[] = [
        {
          id: "1",
          title: "Teknisi Jaringan Internet",
          department: "Teknisi",
          location: "Aceh",
          type: "full-time",
          description: "",
          requirements: [
            "S1 Teknik Sipil atau Arsitektur",
            "Pengalaman minimal 3 tahun sebagai Project Manager",
            "Menguasai software AutoCAD dan MS Project",
            "Kemampuan leadership dan komunikasi yang baik",
          ],
          benefits: [
            "Gaji kompetitif sesuai pengalaman",
            "Tunjangan kesehatan dan keluarga",
            "Bonus kinerja tahunan",
            "Pelatihan dan pengembangan karir",
          ],
          salary: "Rp 8.000.000 - Rp 12.000.000",
          deadline: "2025-08-22",
          published: true,
          flyer: "/karir1.jpg",
        },
        {
          id: "2",
          title: "Field Collection Staff",
          department: "Staff",
          location: "Aceh",
          type: "full-time",
          description: "",
          requirements: [
            "S1 semua jurusan",
            "Pengalaman sales minimal 2 tahun",
            "Kemampuan presentasi dan negosiasi",
            "Berpenampilan menarik dan komunikatif",
          ],
          benefits: [
            "Gaji pokok + komisi menarik",
            "Tunjangan transportasi dan komunikasi",
            "Insentif pencapaian target",
            "Jenjang karir yang jelas",
          ],
          salary: "Rp 5.000.000 - Rp 8.000.000 + Komisi",
          deadline: "2025-07-25",
          published: true,
          flyer: "/karir2.jpg",
        },
        {
          id: "3",
          title: "Sales Executive",
          department: "Sales",
          location: "Aceh",
          type: "full-time",
          description: "",
          requirements: [
            "SMA/SMK sederajat",
            "Pengalaman supervisi minimal 2 tahun",
            "Memahami standar kebersihan dan K3",
            "Mampu bekerja shift dan mobile",
          ],
          benefits: [
            "Gaji sesuai UMR + tunjangan",
            "Seragam dan peralatan kerja",
            "BPJS Kesehatan dan Ketenagakerjaan",
            "Bonus kinerja bulanan",
          ],
          salary: "Rp 4.500.000 - Rp 6.000.000",
          deadline: "2025-07-15",
          published: true,
          flyer: "/karir3.jpg",
        },
      ];
      setCareers(defaultCareers);
      localStorage.setItem("company-careers", JSON.stringify(defaultCareers));
    }
  }, []);

  const publishedCareers = careers.filter((career) => career.published);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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

              <Link
                href="/gallery"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Galeri
              </Link>
              <Link href="/career" className="text-primary font-medium">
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
          <Briefcase className="h-16 w-16 mx-auto mb-6 text-white/90" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Karir Bersama Kami
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Bergabunglah dengan tim profesional One Seulanga Nusantara dan
            kembangkan karir Anda
          </p>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Lowongan Kerja Terbuka
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Temukan peluang karir yang sesuai dengan passion dan keahlian Anda
            </p>
          </div>

          {publishedCareers.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Belum Ada Lowongan
              </h3>
              <p className="text-gray-500">
                Saat ini belum ada lowongan kerja yang tersedia.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publishedCareers.map((career) => (
                <Card
                  key={career.id}
                  className="hover:shadow-lg transition-shadow overflow-hidden "
                >
                  <CardContent className="p-2">
                    {career.flyer && (
                      <div className="relative lg:h-80 h-96 w-full">
                        <Image
                          src={career.flyer || "/placeholder.svg"}
                          alt={`Lowongan ${career.title}`}
                          fill
                          className="bg-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {career.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        {career.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{career.department}</span>
                        <span>{career.location}</span>
                      </div>
                    </div>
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
                    href="/projects"
                    className="hover:text-white transition-colors"
                  >
                    Proyek
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="hover:text-white transition-colors"
                  >
                    Galeri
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
