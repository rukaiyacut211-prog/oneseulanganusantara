"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Building2,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  LogOut,
  Calendar,
  User,
  Save,
  Camera,
  Briefcase,
  MapPin,
} from "lucide-react";
import Link from "next/link";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  published: boolean;
}

interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: "sales" | "pemasangan";
  date: string;
  published: boolean;
}

interface CareerItem {
  id: string;
  title: string;
  department: string;
  location: string;
  note: string;
  flyer: string;
  published: boolean;
}

const NEWS_CATEGORIES = [
  "Penghargaan",
  "Layanan",
  "Inovasi",
  "Sponsorship",
];

export default function AdminDashboard() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [galleries, setGalleries] = useState<GalleryItem[]>([]);
  const [careers, setCareers] = useState<CareerItem[]>([]);
  const [activeTab, setActiveTab] = useState("news");

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(
    null
  );
  const [editingCareer, setEditingCareer] = useState<CareerItem | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
  });

  const [galleryFormData, setGalleryFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    category: "sales" as "sales" | "pemasangan",
  });

  const [careerFormData, setCareerFormData] = useState({
    title: "",
    department: "",
    location: "",
    note: "",
    flyer: "",
  });

  useEffect(() => {
    const loggedIn = localStorage.getItem("admin-logged-in");
    if (loggedIn !== "true") {
      window.location.href = "/admin";
      return;
    }
    setIsLoggedIn(true);

    const savedNews = localStorage.getItem("company-news");
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    }

    const savedGalleries = localStorage.getItem("company-galleries");
    if (savedGalleries) {
      setGalleries(JSON.parse(savedGalleries));
    }

    const savedCareers = localStorage.getItem("company-careers");
    if (savedCareers) {
      setCareers(JSON.parse(savedCareers));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin-logged-in");
    localStorage.removeItem("admin-email");
    window.location.href = "/admin";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category) return;

    const newNews: NewsItem = {
      id: editingNews ? editingNews.id : Date.now().toString(),
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      category: formData.category,
      author: "Admin",
      date: editingNews
        ? editingNews.date
        : new Date().toISOString().split("T")[0],
      published: editingNews ? editingNews.published : false,
    };

    const updatedNews = editingNews
      ? news.map((item) => (item.id === editingNews.id ? newNews : item))
      : [newNews, ...news];

    setNews(updatedNews);
    localStorage.setItem("company-news", JSON.stringify(updatedNews));

    setFormData({ title: "", excerpt: "", content: "", category: "" });
    setShowForm(false);
    setEditingNews(null);
  };

  const handleGallerySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newGallery: GalleryItem = {
      id: editingGallery ? editingGallery.id : Date.now().toString(),
      title: galleryFormData.title,
      description: galleryFormData.description,
      imageUrl: galleryFormData.imageUrl,
      category: galleryFormData.category,
      date: editingGallery
        ? editingGallery.date
        : new Date().toISOString().split("T")[0],
      published: editingGallery ? editingGallery.published : false,
    };

    const updatedGalleries = editingGallery
      ? galleries.map((item) =>
          item.id === editingGallery.id ? newGallery : item
        )
      : [newGallery, ...galleries];

    setGalleries(updatedGalleries);
    localStorage.setItem("company-galleries", JSON.stringify(updatedGalleries));

    setGalleryFormData({
      title: "",
      description: "",
      imageUrl: "",
      category: "sales",
    });
    setShowForm(false);
    setEditingGallery(null);
  };

  const handleCareerSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newCareer: CareerItem = {
      id: editingCareer ? editingCareer.id : Date.now().toString(),
      title: careerFormData.title,
      department: careerFormData.department,
      location: careerFormData.location,
      note: careerFormData.note,
      flyer: careerFormData.flyer,
      published: editingCareer ? editingCareer.published : false,
    };

    const updatedCareers = editingCareer
      ? careers.map((item) =>
          item.id === editingCareer.id ? newCareer : item
        )
      : [newCareer, ...careers];

    setCareers(updatedCareers);
    localStorage.setItem("company-careers", JSON.stringify(updatedCareers));

    setCareerFormData({
      title: "",
      department: "",
      location: "",
      note: "",
      flyer: "",
    });
    setShowForm(false);
    setEditingCareer(null);
  };

  const handleEdit = (newsItem: NewsItem) => {
    setEditingNews(newsItem);
    setEditingGallery(null);
    setEditingCareer(null);
    setFormData({
      title: newsItem.title,
      excerpt: newsItem.excerpt,
      content: newsItem.content,
      category: newsItem.category,
    });
    setShowForm(true);
  };

  const handleEditGallery = (galleryItem: GalleryItem) => {
    setEditingGallery(galleryItem);
    setEditingNews(null);
    setEditingCareer(null);
    setGalleryFormData({
      title: galleryItem.title,
      description: galleryItem.description,
      imageUrl: galleryItem.imageUrl,
      category: galleryItem.category,
    });
    setShowForm(true);
  };

  const handleEditCareer = (careerItem: CareerItem) => {
    setEditingCareer(careerItem);
    setEditingNews(null);
    setEditingGallery(null);
    setCareerFormData({
      title: careerItem.title,
      department: careerItem.department,
      location: careerItem.location,
      note: careerItem.note,
      flyer: careerItem.flyer,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
      const updatedNews = news.filter((item) => item.id !== id);
      setNews(updatedNews);
      localStorage.setItem("company-news", JSON.stringify(updatedNews));
    }
  };

  const handleDeleteGallery = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus galeri ini?")) {
      const updatedGalleries = galleries.filter((item) => item.id !== id);
      setGalleries(updatedGalleries);
      localStorage.setItem(
        "company-galleries",
        JSON.stringify(updatedGalleries)
      );
    }
  };

  const handleDeleteCareer = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus lowongan ini?")) {
      const updatedCareers = careers.filter((item) => item.id !== id);
      setCareers(updatedCareers);
      localStorage.setItem("company-careers", JSON.stringify(updatedCareers));
    }
  };

  const togglePublish = (id: string) => {
    const updatedNews = news.map((item) =>
      item.id === id ? { ...item, published: !item.published } : item
    );
    setNews(updatedNews);
    localStorage.setItem("company-news", JSON.stringify(updatedNews));
  };

  const toggleGalleryPublish = (id: string) => {
    const updatedGalleries = galleries.map((item) =>
      item.id === id ? { ...item, published: !item.published } : item
    );
    setGalleries(updatedGalleries);
    localStorage.setItem("company-galleries", JSON.stringify(updatedGalleries));
  };

  const toggleCareerPublish = (id: string) => {
    const updatedCareers = careers.map((item) =>
      item.id === id ? { ...item, published: !item.published } : item
    );
    setCareers(updatedCareers);
    localStorage.setItem("company-careers", JSON.stringify(updatedCareers));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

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
                <p className="text-sm text-gray-600">Admin Dashboard</p>
              </div>
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                href="/news"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Lihat Website
              </Link>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Dashboard Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Dashboard Admin
            </h1>
            <p className="text-gray-600">
              Kelola berita, galeri, dan lowongan kerja
            </p>
          </div>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(value) => {
            setActiveTab(value);
            setShowForm(false);
            setEditingNews(null);
            setEditingGallery(null);
            setEditingCareer(null);
          }}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="news">Berita</TabsTrigger>
            <TabsTrigger value="gallery">Galeri</TabsTrigger>
            <TabsTrigger value="career">Karir</TabsTrigger>
          </TabsList>

          {/* News Tab */}
          <TabsContent value="news" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Total Berita
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">
                    {news.length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Dipublikasikan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {news.filter((item) => item.published).length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Draft
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">
                    {news.filter((item) => !item.published).length}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={() => {
                  setShowForm(true);
                  setEditingNews(null);
                  setEditingGallery(null);
                  setEditingCareer(null);
                  setFormData({
                    title: "",
                    excerpt: "",
                    content: "",
                    category: "",
                  });
                }}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="mr-2 h-4 w-4" />
                Tambah Berita
              </Button>
            </div>

            {/* Add/Edit News Form */}
            {showForm && !editingGallery && !editingCareer && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    {editingNews ? "Edit Berita" : "Tambah Berita Baru"}
                  </CardTitle>
                  <CardDescription>
                    {editingNews
                      ? "Perbarui informasi berita"
                      : "Buat berita baru untuk dipublikasikan"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Judul Berita</Label>
                        <Input
                          id="title"
                          value={formData.title}
                          onChange={(e) =>
                            setFormData({ ...formData, title: e.target.value })
                          }
                          placeholder="Masukkan judul berita"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Kategori</Label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) =>
                            setFormData({ ...formData, category: value })
                          }
                          required
                        >
                          <SelectTrigger id="category">
                            <SelectValue placeholder="Pilih kategori berita" />
                          </SelectTrigger>
                          <SelectContent>
                            {formData.category &&
                              !NEWS_CATEGORIES.includes(formData.category) && (
                                <SelectItem value={formData.category}>
                                  {formData.category}
                                </SelectItem>
                              )}
                            {NEWS_CATEGORIES.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="excerpt">Ringkasan</Label>
                      <Textarea
                        id="excerpt"
                        value={formData.excerpt}
                        onChange={(e) =>
                          setFormData({ ...formData, excerpt: e.target.value })
                        }
                        placeholder="Ringkasan singkat berita (akan ditampilkan di halaman utama)"
                        rows={3}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="content">Konten Lengkap</Label>
                      <Textarea
                        id="content"
                        value={formData.content}
                        onChange={(e) =>
                          setFormData({ ...formData, content: e.target.value })
                        }
                        placeholder="Tulis konten lengkap berita di sini..."
                        rows={8}
                        required
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="submit"
                        className="bg-primary hover:bg-primary/90"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        {editingNews ? "Update Berita" : "Simpan Berita"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowForm(false);
                          setEditingNews(null);
                          setFormData({
                            title: "",
                            excerpt: "",
                            content: "",
                            category: "",
                          });
                        }}
                      >
                        Batal
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* News List */}
            <Card>
              <CardHeader>
                <CardTitle>Daftar Berita</CardTitle>
                <CardDescription>
                  Kelola semua berita yang telah dibuat
                </CardDescription>
              </CardHeader>
              <CardContent>
                {news.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600">
                      Belum ada berita yang dibuat.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {news.map((item) => (
                      <div key={item.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge
                                className={
                                  item.published
                                    ? "bg-green-100 text-green-800"
                                    : "bg-orange-100 text-orange-800"
                                }
                              >
                                {item.published ? "Published" : "Draft"}
                              </Badge>
                              <Badge variant="outline">{item.category}</Badge>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                              {item.excerpt}
                            </p>
                            <div className="flex items-center text-xs text-gray-500 gap-4">
                              <div className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {new Date(item.date).toLocaleDateString(
                                  "id-ID"
                                )}
                              </div>
                              <div className="flex items-center">
                                <User className="h-3 w-3 mr-1" />
                                {item.author}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => togglePublish(item.id)}
                            >
                              {item.published ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(item)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDelete(item.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Total Galeri
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">
                    {galleries.length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Sales
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">
                    {
                      galleries.filter((item) => item.category === "sales")
                        .length
                    }
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Pemasangan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {
                      galleries.filter((item) => item.category === "pemasangan")
                        .length
                    }
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={() => {
                  setShowForm(true);
                  setEditingNews(null);
                  setEditingGallery(null);
                  setEditingCareer(null);
                  setGalleryFormData({
                    title: "",
                    description: "",
                    imageUrl: "",
                    category: "sales",
                  });
                }}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="mr-2 h-4 w-4" />
                Tambah Galeri
              </Button>
            </div>

            {showForm && !editingNews && !editingCareer && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    {editingGallery ? "Edit Galeri" : "Tambah Galeri Baru"}
                  </CardTitle>
                  <CardDescription>
                    {editingGallery
                      ? "Perbarui informasi galeri"
                      : "Tambah foto baru ke galeri"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleGallerySubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="gallery-title">Judul Galeri</Label>
                        <Input
                          id="gallery-title"
                          value={galleryFormData.title}
                          onChange={(e) =>
                            setGalleryFormData({
                              ...galleryFormData,
                              title: e.target.value,
                            })
                          }
                          placeholder="Masukkan judul galeri"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gallery-category">Kategori</Label>
                        <Select
                          value={galleryFormData.category}
                          onValueChange={(value: "sales" | "pemasangan") =>
                            setGalleryFormData({
                              ...galleryFormData,
                              category: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih kategori" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sales">Sales</SelectItem>
                            <SelectItem value="pemasangan">
                              Pemasangan
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gallery-image">URL Gambar</Label>
                      <Input
                        id="gallery-image"
                        value={galleryFormData.imageUrl}
                        onChange={(e) =>
                          setGalleryFormData({
                            ...galleryFormData,
                            imageUrl: e.target.value,
                          })
                        }
                        placeholder="https://example.com/image.jpg"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gallery-description">Deskripsi</Label>
                      <Textarea
                        id="gallery-description"
                        value={galleryFormData.description}
                        onChange={(e) =>
                          setGalleryFormData({
                            ...galleryFormData,
                            description: e.target.value,
                          })
                        }
                        placeholder="Deskripsi galeri..."
                        rows={4}
                        required
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="submit"
                        className="bg-primary hover:bg-primary/90"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        {editingGallery ? "Update Galeri" : "Simpan Galeri"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowForm(false);
                          setEditingGallery(null);
                          setGalleryFormData({
                            title: "",
                            description: "",
                            imageUrl: "",
                            category: "sales",
                          });
                        }}
                      >
                        Batal
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Daftar Galeri</CardTitle>
                <CardDescription>Kelola semua foto galeri</CardDescription>
              </CardHeader>
              <CardContent>
                {galleries.length === 0 ? (
                  <div className="text-center py-8">
                    <Camera className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600">
                      Belum ada galeri yang dibuat.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {galleries.map((item) => (
                      <div key={item.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge
                                className={
                                  item.published
                                    ? "bg-green-100 text-green-800"
                                    : "bg-orange-100 text-orange-800"
                                }
                              >
                                {item.published ? "Published" : "Draft"}
                              </Badge>
                              <Badge
                                className={
                                  item.category === "sales"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-green-100 text-green-800"
                                }
                              >
                                {item.category === "sales"
                                  ? "Sales"
                                  : "Pemasangan"}
                              </Badge>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                              {item.description}
                            </p>
                            <div className="flex items-center text-xs text-gray-500">
                              <Calendar className="h-3 w-3 mr-1" />
                              {new Date(item.date).toLocaleDateString("id-ID")}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => toggleGalleryPublish(item.id)}
                            >
                              {item.published ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditGallery(item)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteGallery(item.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Career Tab */}
          <TabsContent value="career" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Total Lowongan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">
                    {careers.length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Dipublikasikan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {careers.filter((item) => item.published).length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Draft
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">
                    {careers.filter((item) => !item.published).length}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={() => {
                  setShowForm(true);
                  setEditingNews(null);
                  setEditingGallery(null);
                  setEditingCareer(null);
                  setCareerFormData({
                    title: "",
                    department: "",
                    location: "",
                    note: "",
                    flyer: "",
                  });
                }}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="mr-2 h-4 w-4" />
                Tambah Lowongan
              </Button>
            </div>

            {showForm && !editingNews && !editingGallery && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    {editingCareer ? "Edit Lowongan" : "Tambah Lowongan Baru"}
                  </CardTitle>
                  <CardDescription>
                    {editingCareer
                      ? "Perbarui informasi lowongan kerja"
                      : "Buat lowongan kerja baru"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCareerSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="career-title">Posisi / Judul</Label>
                        <Input
                          id="career-title"
                          value={careerFormData.title}
                          onChange={(e) =>
                            setCareerFormData({
                              ...careerFormData,
                              title: e.target.value,
                            })
                          }
                          placeholder="Contoh: Teknisi Lapangan"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="career-department">Departemen</Label>
                        <Input
                          id="career-department"
                          value={careerFormData.department}
                          onChange={(e) =>
                            setCareerFormData({
                              ...careerFormData,
                              department: e.target.value,
                            })
                          }
                          placeholder="Contoh: Operasional"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="career-location">Lokasi</Label>
                        <Input
                          id="career-location"
                          value={careerFormData.location}
                          onChange={(e) =>
                            setCareerFormData({
                              ...careerFormData,
                              location: e.target.value,
                            })
                          }
                          placeholder="Langsa, Aceh, Indonesia"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="career-flyer">URL Flyer / Gambar</Label>
                      <Input
                        id="career-flyer"
                        value={careerFormData.flyer}
                        onChange={(e) =>
                          setCareerFormData({
                            ...careerFormData,
                            flyer: e.target.value,
                          })
                        }
                        placeholder="https://example.com/flyer.jpg"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="career-note">Keterangan / Persyaratan</Label>
                      <Textarea
                        id="career-note"
                        value={careerFormData.note}
                        onChange={(e) =>
                          setCareerFormData({
                            ...careerFormData,
                            note: e.target.value,
                          })
                        }
                        placeholder="Tuliskan kualifikasi atau informasi lowongan..."
                        rows={4}
                        required
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="submit"
                        className="bg-primary hover:bg-primary/90"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        {editingCareer ? "Update Lowongan" : "Simpan Lowongan"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowForm(false);
                          setEditingCareer(null);
                          setCareerFormData({
                            title: "",
                            department: "",
                            location: "",
                            note: "",
                            flyer: "",
                          });
                        }}
                      >
                        Batal
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Daftar Lowongan Kerja</CardTitle>
                <CardDescription>Kelola semua lowongan kerja</CardDescription>
              </CardHeader>
              <CardContent>
                {careers.length === 0 ? (
                  <div className="text-center py-8">
                    <Briefcase className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600">
                      Belum ada lowongan kerja yang dibuat.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {careers.map((item) => (
                      <div key={item.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge
                                className={
                                  item.published
                                    ? "bg-green-100 text-green-800"
                                    : "bg-orange-100 text-orange-800"
                                }
                              >
                                {item.published ? "Published" : "Draft"}
                              </Badge>
                              <Badge variant="outline">{item.department}</Badge>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                              {item.note}
                            </p>
                            <div className="flex items-center text-xs text-gray-500">
                              <MapPin className="h-3 w-3 mr-1" />
                              {item.location}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => toggleCareerPublish(item.id)}
                            >
                              {item.published ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditCareer(item)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteCareer(item.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}