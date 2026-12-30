import { useState, useEffect, useRef } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  X,
  Edit2,
  Trash2,
  Star,
  Upload,
  Images,
  Sparkles,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import {
  PortfolioItem,
  PortfolioAspect,
  portfolioCategories,
  getPortfolioItems,
  savePortfolioItems,
} from "@/data/portfolio";
import {
  getHeroSlides,
  saveHeroSlides,
} from "@/data/heroSlides";
import {
  SERVICE_DEFINITIONS,
  ServiceImagesMap,
  getServiceImagesMap,
  saveServiceImagesMap,
} from "@/data/services";
import { readImageFileAsDataUrl } from "@/lib/imageUpload";

const editableCategories = portfolioCategories.filter((c) => c !== "All");
const aspects: { label: string; value: PortfolioAspect }[] = [
  { label: "Portrait (3:4)", value: "aspect-[3/4]" },
  { label: "Landscape (4:3)", value: "aspect-[4/3]" },
  { label: "Square (1:1)", value: "aspect-square" },
];

const emptyForm = (): Omit<PortfolioItem, "id"> => ({
  title: "",
  category: "Portrait",
  aspect: "aspect-[3/4]",
  src: "",
  topPreferred: true,
});

const PortfolioAdmin = () => {
  const [activeTab, setActiveTab] = useState<"portfolio" | "hero" | "services">("portfolio");
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [heroSlides, setHeroSlides] = useState<string[]>(() => getHeroSlides());
  const [uploadingSlideIdx, setUploadingSlideIdx] = useState<number | null>(null);
  const [serviceImages, setServiceImages] = useState<ServiceImagesMap>(() => getServiceImagesMap());
  const [uploadingServiceSlot, setUploadingServiceSlot] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [onlyTopPreferred, setOnlyTopPreferred] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [formData, setFormData] = useState<Omit<PortfolioItem, "id">>(emptyForm());
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setItems(getPortfolioItems());
    setHeroSlides(getHeroSlides());
    setServiceImages(getServiceImagesMap());
  }, []);

  const handleServiceImageUpload = async (
    serviceId: string,
    slotIdx: 0 | 1 | 2,
    file?: File
  ) => {
    if (!file) return;
    const slotKey = `${serviceId}-${slotIdx}`;
    setUploadingServiceSlot(slotKey);
    try {
      const dataUrl = await readImageFileAsDataUrl(file, 1100, 0.78, "services");
      const current = serviceImages[serviceId] || ["", "", ""];
      const nextTuple = current.map((val, i) => (i === slotIdx ? dataUrl : val)) as [
        string,
        string,
        string,
      ];
      const updated = { ...serviceImages, [serviceId]: nextTuple };
      saveServiceImagesMap(updated);
      setServiceImages(updated);
      toast.success(`Sample ${slotIdx + 1} uploaded`);
    } catch {
      toast.error("Could not process image or storage limit reached");
    } finally {
      setUploadingServiceSlot(null);
    }
  };

  const handleServiceImageUrlChange = (
    serviceId: string,
    slotIdx: 0 | 1 | 2,
    value: string
  ) => {
    const current = serviceImages[serviceId] || ["", "", ""];
    const nextTuple = current.map((val, i) => (i === slotIdx ? value : val)) as [
      string,
      string,
      string,
    ];
    setServiceImages({ ...serviceImages, [serviceId]: nextTuple });
  };

  const handleSaveServiceImages = () => {
    try {
      saveServiceImagesMap(serviceImages);
      toast.success("Service sample images saved");
    } catch {
      toast.error("Storage limit reached. Try smaller images or image URLs.");
    }
  };

  const handleHeroSlideUpload = async (idx: number, file?: File) => {
    if (!file) return;
    setUploadingSlideIdx(idx);
    try {
      const dataUrl = await readImageFileAsDataUrl(file, 1600, 0.82, "hero");
      const updated = heroSlides.map((s, i) => (i === idx ? dataUrl : s));
      saveHeroSlides(updated);
      setHeroSlides(updated);
      toast.success(`Hero slide ${idx + 1} updated`);
    } catch {
      toast.error("Could not process image or storage limit reached");
    } finally {
      setUploadingSlideIdx(null);
    }
  };

  const handleHeroSlideUrlChange = (idx: number, value: string) => {
    const updated = heroSlides.map((s, i) => (i === idx ? value : s));
    setHeroSlides(updated);
  };

  const handleSaveHeroSlides = () => {
    try {
      saveHeroSlides(heroSlides);
      toast.success("Hero background slides saved");
    } catch {
      toast.error("Storage limit reached. Try smaller images or image URLs.");
    }
  };

  const persist = (updated: PortfolioItem[]) => {
    setItems(updated);
    savePortfolioItems(updated);
  };

  const openModal = (item?: PortfolioItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        category: item.category,
        aspect: item.aspect,
        src: item.src,
        topPreferred: item.topPreferred,
      });
    } else {
      setEditingItem(null);
      setFormData(emptyForm());
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const dataUrl = await readImageFileAsDataUrl(file, 1400, 0.82, "portfolio");
      setFormData((prev) => ({ ...prev, src: dataUrl }));
      toast.success("Image uploaded");
    } catch {
      toast.error("Could not process image");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error("Please enter a title");
      return;
    }
    if (!formData.src.trim()) {
      toast.error("Please provide an image URL or upload an image");
      return;
    }

    const newItem: PortfolioItem = {
      ...formData,
      id: editingItem?.id || `pf-${crypto.randomUUID().slice(0, 8)}`,
    };

    const updated = editingItem
      ? items.map((it) => (it.id === editingItem.id ? newItem : it))
      : [newItem, ...items];

    try {
      persist(updated);
      toast.success(editingItem ? "Portfolio item updated" : "Portfolio item added");
      closeModal();
    } catch {
      toast.error("Storage limit reached. Try smaller images or image URLs.");
    }
  };

  const handleDelete = (id: string) => {
    const updated = items.filter((it) => it.id !== id);
    persist(updated);
    toast.success("Portfolio item removed");
  };

  const toggleTopPreferred = (id: string) => {
    const updated = items.map((it) =>
      it.id === id ? { ...it, topPreferred: !it.topPreferred } : it
    );
    persist(updated);
    const target = updated.find((it) => it.id === id);
    toast.success(
      target?.topPreferred ? "Marked as Top Preferred (Home Page)" : "Removed from Top Preferred"
    );
  };

  const filtered = items.filter((it) => {
    const matchesCat = filterCategory === "All" || it.category === filterCategory;
    const matchesPreferred = !onlyTopPreferred || it.topPreferred;
    const matchesQuery =
      it.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      it.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesPreferred && matchesQuery;
  });

  const preferredCount = items.filter((it) => it.topPreferred).length;

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              {activeTab === "portfolio"
                ? "Portfolio Manager"
                : activeTab === "hero"
                  ? "Hero Background (4 Slides)"
                  : "Service Sample Images (3 per Service)"}
            </h2>
            <p className="font-body text-sm text-muted-foreground mt-1">
              {activeTab === "portfolio" ? (
                <>
                  Manage all portfolio images. Starred <strong className="text-primary">Top Preferred</strong> images ({preferredCount}) appear on the Home Page.
                </>
              ) : activeTab === "hero" ? (
                "Upload or paste 4 background images that auto-swipe on the Home Page hero section."
              ) : (
                "Upload 3 sample images for each service so visitors can preview how every service looks."
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {activeTab === "portfolio" ? (
              <button
                onClick={() => openModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-black font-body text-xs font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
              >
                <Plus size={16} />
                Add Photo
              </button>
            ) : activeTab === "hero" ? (
              <button
                onClick={handleSaveHeroSlides}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-black font-body text-xs font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
              >
                Save Hero Slides
              </button>
            ) : (
              <button
                onClick={handleSaveServiceImages}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-black font-body text-xs font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
              >
                Save Service Samples
              </button>
            )}
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-2 bg-[#111] border border-white/5 rounded-2xl p-2 w-fit">
          <button
            type="button"
            onClick={() => setActiveTab("portfolio")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-body uppercase tracking-wider transition-colors ${
              activeTab === "portfolio"
                ? "bg-primary text-black font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Images size={14} />
            Portfolio Gallery
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("hero")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-body uppercase tracking-wider transition-colors ${
              activeTab === "hero"
                ? "bg-primary text-black font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sparkles size={14} />
            Hero Background (4 Slides)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("services")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-body uppercase tracking-wider transition-colors ${
              activeTab === "services"
                ? "bg-primary text-black font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Layers size={14} />
            Service Samples (3 each)
          </button>
        </div>

        {activeTab === "services" ? (
          <div className="space-y-6">
            {SERVICE_DEFINITIONS.map((service) => {
              const samples = serviceImages[service.id] || service.defaultImages;
              return (
                <div
                  key={service.id}
                  className="bg-[#111] border border-white/5 rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-full bg-primary/15 border border-primary/30 text-[11px] font-display text-primary">
                        {service.number}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground font-body">
                      {service.highlights.join(" • ")}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {([0, 1, 2] as const).map((slotIdx) => {
                      const slotKey = `${service.id}-${slotIdx}`;
                      return (
                        <div
                          key={slotIdx}
                          className="bg-black/40 border border-white/10 rounded-xl overflow-hidden flex flex-col"
                        >
                          <div className="relative aspect-[16/10] bg-black/60">
                            <img
                              src={samples[slotIdx]}
                              alt={`${service.title} sample ${slotIdx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/10 text-[10px] font-body uppercase tracking-wider text-primary">
                              Sample {slotIdx + 1}
                            </span>
                          </div>
                          <div className="p-3 space-y-2">
                            <label className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary/15 border border-primary/30 text-primary hover:bg-primary hover:text-black text-[11px] font-body uppercase tracking-wider font-semibold transition-colors">
                              <Upload size={13} />
                              {uploadingServiceSlot === slotKey
                                ? "Uploading..."
                                : `Upload Sample ${slotIdx + 1}`}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  handleServiceImageUpload(service.id, slotIdx, e.target.files?.[0]);
                                  e.target.value = "";
                                }}
                              />
                            </label>
                            <input
                              type="text"
                              value={samples[slotIdx]}
                              onChange={(e) =>
                                handleServiceImageUrlChange(service.id, slotIdx, e.target.value)
                              }
                              placeholder="Or paste image URL..."
                              className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-[11px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : activeTab === "hero" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {heroSlides.map((slideSrc, idx) => (
              <div
                key={idx}
                className="bg-[#111] border border-white/5 hover:border-primary/30 rounded-2xl overflow-hidden flex flex-col transition-colors"
              >
                <div className="relative aspect-[16/9] bg-black/50 overflow-hidden">
                  <img
                    src={slideSrc}
                    alt={`Hero Slide ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-body uppercase tracking-wider text-primary">
                    Slide {idx + 1} of 4
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary/15 border border-primary/30 text-primary hover:bg-primary hover:text-black text-xs font-body uppercase tracking-wider font-semibold transition-colors">
                      <Upload size={14} />
                      {uploadingSlideIdx === idx ? "Uploading..." : `Upload Slide ${idx + 1}`}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          handleHeroSlideUpload(idx, e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={slideSrc}
                    onChange={(e) => handleHeroSlideUrlChange(idx, e.target.value)}
                    placeholder="Or paste image URL..."
                    className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
        {/* Filters & Search */}
        <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between bg-[#111] border border-white/5 rounded-2xl p-4">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search portfolio by title..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>
            <button
              onClick={() => setOnlyTopPreferred(!onlyTopPreferred)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-body uppercase tracking-wider border transition-colors ${
                onlyTopPreferred
                  ? "bg-primary/20 border-primary text-primary"
                  : "bg-black/30 border-white/10 text-muted-foreground hover:text-foreground"
              }`}
            >
              <Star size={14} className={onlyTopPreferred ? "fill-primary" : ""} />
              Top Preferred ({preferredCount})
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-body uppercase tracking-wider transition-colors ${
                  filterCategory === cat
                    ? "bg-primary text-black font-semibold"
                    : "bg-white/5 text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              className="bg-[#111] border border-white/5 hover:border-primary/30 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div className="relative aspect-[4/3] bg-black/50 overflow-hidden">
                <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-black/30" />

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-body uppercase tracking-wider text-primary">
                  {item.category}
                </span>

                <button
                  onClick={() => toggleTopPreferred(item.id)}
                  title={item.topPreferred ? "Top Preferred (Home Page)" : "Mark as Top Preferred"}
                  className={`absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all ${
                    item.topPreferred
                      ? "bg-primary text-black border-primary"
                      : "bg-black/60 text-muted-foreground border-white/15 hover:text-primary"
                  }`}
                >
                  <Star size={15} className={item.topPreferred ? "fill-black" : ""} />
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-foreground truncate">
                    {item.title}
                  </h3>
                  <p className="font-body text-[11px] text-muted-foreground">
                    {item.topPreferred ? "Home Page: Top Preferred" : "Portfolio Page Only"}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => openModal(item)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-primary/20 text-foreground hover:text-primary transition-colors"
                    title="Edit photo"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-foreground hover:text-red-400 transition-colors"
                    title="Delete photo"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
          </>
        )}
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 my-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl font-bold text-foreground">
                  {editingItem ? "Edit Portfolio Photo" : "Add Portfolio Photo"}
                </h3>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-5">
                <div>
                  <label className="block text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Golden Hour Portrait"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-foreground focus:outline-none focus:border-primary"
                    >
                      {editableCategories.map((cat) => (
                        <option key={cat} value={cat} className="bg-[#111]">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-body uppercase tracking-wider text-muted-foreground mb-1.5">
                      Aspect Ratio
                    </label>
                    <select
                      value={formData.aspect}
                      onChange={(e) =>
                        setFormData({ ...formData, aspect: e.target.value as PortfolioAspect })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm text-foreground focus:outline-none focus:border-primary"
                    >
                      {aspects.map((a) => (
                        <option key={a.value} value={a.value} className="bg-[#111]">
                          {a.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Image Upload or URL */}
                <div className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-body uppercase tracking-wider text-muted-foreground">
                      Photo *
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isUploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/15 text-primary text-xs font-body hover:bg-primary/25 transition-colors"
                    >
                      <Upload size={13} />
                      Upload File
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.src}
                    onChange={(e) => setFormData({ ...formData, src: e.target.value })}
                    placeholder="Paste image URL or upload a file..."
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                  {formData.src && (
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10">
                      <img src={formData.src} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                {/* Top Preferred Toggle */}
                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.topPreferred}
                    onChange={(e) => setFormData({ ...formData, topPreferred: e.target.checked })}
                    className="w-4 h-4 accent-primary rounded"
                  />
                  <span className="text-sm font-body text-foreground">
                    Mark as Top Preferred (Display on Home Page)
                  </span>
                </label>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-5 py-2.5 rounded-xl border border-white/10 text-xs font-body uppercase tracking-wider text-muted-foreground hover:text-foreground"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isUploading}
                    className="px-6 py-2.5 rounded-xl bg-primary text-black text-xs font-body font-semibold uppercase tracking-wider hover:bg-primary/90"
                  >
                    {editingItem ? "Save Changes" : "Add Photo"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default PortfolioAdmin;
