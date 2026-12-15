import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Building2,
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Inovasi",
      description:
        "Selalu mencari cara baru dan lebih baik dalam memberikan solusi terdepan untuk setiap tantangan bisnis.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Integritas",
      description:
        "Berkomitmen pada kejujuran, transparansi, dan etika bisnis yang tinggi dalam setiap tindakan.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Kualitas",
      description:
        "Mengutamakan standar kualitas tinggi dan keunggulan dalam setiap layanan yang kami berikan.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Kolaborasi",
      description:
        "Membangun kerjasama yang kuat dan saling menguntungkan dengan semua stakeholder.",
    },
  ];

  const achievements = [
    {
      number: "3",
      label: "Tahun Pengalaman",
      description: "Melayani berbagai sektor industri",
    },
    {
      number: "15",
      label: "Proyek Selesai",
      description: "Dengan tingkat kepuasan tinggi",
    },
    {
      number: "100+",
      label: "Klien Aktif",
      description: "Dari berbagai industri",
    },
    {
      number: "4",
      label: "Divisi Utama",
      description: "Layanan terintegrasi",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
<Image src="/logoosn.jpeg" alt="Logo OSN"width={48} height={48} className="h-12w-12 object-contain" />              
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  One Seulanga Nusantara
                </h1>
                <p className="text-sm text-gray-600">Innovation & Excellence</p>
              </div>
            </div>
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
        </div>
      </header>

      <section className="py-20 bg-[url('/gedung2.jpg')] bg-cover">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">
            Tentang
            <span className="text-white"> Kami</span>
          </h1>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            One Seulanga Nusantara adalah perusahaan swasta yang mengedepankan
            inovasi dalam memberikan solusi terbaik untuk kebutuhan Anda.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Sejarah Perusahaan
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                One Seulanga Nusantara, sebuah perusahaan swasta yang
                mengedepankan inovasi dan profesionalisme dalam menyediakan
                solusi yang tepat bagi berbagai kebutuhan bisnis. Kami
                berkomitmen untuk memberikan layanan terbaik dalam berbagai
                bidang, meliputi penyediaan barang dan jasa, penyediaan layanan
                jaringan berbasis teknologi terkini, serta penyediaan tenaga
                kerja yang handal dan terlatih
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Sebagai perusahaan yang bergerak di sektor yang sangat dinamis,
                One Seulanga Nusantara memanfaatkan teknologi untuk menciptakan
                nilai tambah bagi para klien kami. Kami tidak hanya menyediakan
                barang dan jasa berkualitas tinggi, tetapi juga menawarkan
                solusi jaringan nirkabel yang efisien dan terintegrasi, guna
                mendukung kebutuhan komunikasi dan konektivitas yang terus
                berkembang
              </p>
              <p className="text-lg text-gray-600"></p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <Card
                  key={index}
                  className="text-center border-0 shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-3xl font-bold text-primary">
                      {achievement.number}
                    </CardTitle>
                    <CardDescription className="font-semibold text-gray-900">
                      {achievement.label}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-gray-600">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visi & Misi
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Komitmen kami untuk menjadi perusahaan terdepan yang memberikan
              nilai terbaik bagi semua stakeholder.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-6">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full text-primary">
                  <Eye className="h-12 w-12" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Visi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Menjadi perusahaan terdepan yang menyediakan solusi
                      inovatif di bidang penyediaan barang dan jasa, layanan
                      jaringan, dan tenaga kerja di Indonesia
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Mewujudkan sinergi teknologi dan sumber daya manusia yang
                      terintegrasi untuk menciptakan solusi yang efisien,
                      efektif, dan berkelanjutan bagi klien kami
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Menjadi mitra terpercaya dalam membantu
                      perusahaan-perusahaan lokal dan internasional untuk
                      berkembang dengan memanfaatkan teknologi terkini dan
                      sumber daya yang handal.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Menciptakan dampak positif bagi industri Indonesia dengan
                      terus berinovasi dalam penyediaan layanan dan produk yang
                      berkualitas tinggi
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Mengembangkan jaringan kemitraan yang luas di berbagai
                      sektor untuk memperkuat posisi kami sebagai pemimpin di
                      pasar global.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-6">
                <div className="mx-auto mb-4 p-4 bg-accent/10 rounded-full text-accent">
                  <Target className="h-12 w-12" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Misi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Memberikan solusi yang tepat waktu dan berkualitas tinggi
                      dalam penyediaan barang dan jasa untuk memenuhi kebutuhan
                      bisnis klien kami.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Menyediakan layanan jaringan berbasis teknologi terkini
                      yang mendukung perkembangan komunikasi dan konektivitas
                      yang efisien bagi berbagai sektor industri
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Mengembangkan dan menyediakan tenaga kerja yang terampil
                      dan kompeten, guna mendukung kelancaran operasional serta
                      meningkatkan produktivitas perusahaan klien kami.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Terus berinovasi dalam mengadopsi teknologi terbaru dan
                      metodologi terbaik untuk memastikan layanan yang kami
                      berikan selalu relevan dan berdaya saing tinggi
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Menjalin hubungan yang kuat dengan para stakeholder
                      melalui kepercayaan, transparansi, dan komitmen terhadap
                      keberhasilan bersama.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nilai-Nilai Perusahaan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Prinsip-prinsip fundamental yang menjadi fondasi dalam setiap
              keputusan dan tindakan kami.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center border-0 shadow-md hover:shadow-lg transition-all duration-300 group"
              >
                <CardHeader>
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    {value.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <span className="font-bold">One Seula nga Nusantara</span>
              </div>
              <p className="text-gray-400">
                Perusahaan inovatif yang memberikan solusi terbaik untuk
                kebutuhan bisnis Anda.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Contractor</li>
                <li>Supplier</li>
                <li>Cleaning Service</li>
                <li>Maintenance.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Perusahaan</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Beranda
                  </Link>
                </li>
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
                    href="/news"
                    className="hover:text-white transition-colors"
                  >
                    Berita
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li>+0641 - 22502</li>
                <li>oneseulanganusantara@yahoo.com</li>
                <li>Jakarta, Indonesia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 One Seulanga Nusantara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
