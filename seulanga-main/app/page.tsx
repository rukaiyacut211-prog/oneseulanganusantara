import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Users,
  Wrench,
  Package,
  Sparkles,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
export default function HomePage() {
  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "CONTRACTOR",
      description:
        "Merupakan salah satu layanan kami dengan menghadirkan tenaga kerja yang berkompeten dan memiliki standar khusus yang sudah diakui nasiona.",
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: "SUPPLIER",
      description:
        "kami memiliki layanan supplier yang terintegritas dan terpecaya yang akan  membantu anda dalam menemukan sebuah produk dengan kualitas terbaik",
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "CLEANING SERVICE",
      description:
        "Kami juga menyediakan layanan Cleaning Service dengan kulitas nomor satu yang didukung oleh tenaga kerja  profesiaonal dan terpercaya",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "MAINTENANCE",
      description:
        "Layanan pemeliharaan dan perawatan yang mengutamakan kualitas, keandalan, serta ketepatan dalam menjaga kinerja fasilitas dan infrastruktur agar tetap optimal dan berfungsi dengan baik"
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
              <Link href="/" className="text-primary font-medium">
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
      <section className="py-48 bg-[url('/gedung.jpg')] bg-cover">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">
            One Seulanga
            <span className="text-white"> Nusantara</span>
          </h1>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
           Perusahaan swasta yang mengedepankan inovasi dalam memberikan
layanan terbaik di bidang kontraktor, supplier, cleaning service, dan maintenance
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kami menyediakan berbagai layanan profesional dengan standar
              kualitas tinggi dan komitmen terhadap inovasi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-center">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-800">
                Tentang Kami
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Inovasi adalah Kunci Kesuksesan Kami
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                One Seulanga Nusantara adalah perusahaan swasta yang
                mengedepankan inovasi dan profesionalisme dalam menyediakan
                solusi yang tepat bagi berbagai kebutuhan bisnis. Kami
                berkomitmen untuk memberikan layanan terbaik dalam berbagai
                bidang, meliputi penyediaan barang dan jasa, penyediaan layanan
                jaringan berbasis teknologi terkini, serta penyediaan tenaga
                kerja yang handal dan terlatih
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Komitmen terhadap kualitas dan inovasi
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Tim profesional berpengalaman
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Solusi terintegrasi untuk berbagai kebutuhan
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/gedung.jpg"
                alt="One Seulanga Nusantara Office"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hubungi Kami
            </h2>
            <p className="text-lg text-gray-600">
              Siap membantu kebutuhan bisnis Anda dengan solusi terbaik
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-md">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 w-fit">
                  <Phone className="h-6 w-6" />
                </div>
                <CardTitle>Telepon</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">0822-7292-2505</p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 w-fit">
                  <Mail className="h-6 w-6" />
                </div>
                <CardTitle>Email</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">oneseulanganusantara@yahoo.com</p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 w-fit">
                  <MapPin className="h-6 w-6" />
                </div>
                <CardTitle>Alamat</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Langsa, Aceh, Indonesia.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <span className="font-bold"> One Seulanga Nusantara</span>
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
                <li>Maintenance</li>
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
                <li>Aceh, Indonesia</li>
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
