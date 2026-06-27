import React, { useState, useEffect, useRef } from 'react';
import { Upload, CheckCircle, XCircle, Loader2, Image as ImageIcon, Sparkles, RefreshCw } from 'lucide-react';

const CATEGORY_CONFIG = [
    {
        key: 'giftingImageHer',
        label: 'Gifts For Her',
        subtitle: 'Elegant jewellery for women',
        gradient: 'from-rose-500/20 via-pink-400/10 to-amber-300/20',
        borderColor: 'border-rose-200',
        accentColor: 'text-rose-500',
        bgAccent: 'bg-rose-50',
        defaultImage: '/images/gifting_her.png',
    },
    {
        key: 'giftingImageHim',
        label: 'Gifts For Him',
        subtitle: 'Refined pieces for men',
        gradient: 'from-blue-500/20 via-indigo-400/10 to-amber-300/20',
        borderColor: 'border-blue-200',
        accentColor: 'text-blue-500',
        bgAccent: 'bg-blue-50',
        defaultImage: '/images/gifting_him.png',
    },
    {
        key: 'giftingImageKids',
        label: 'Gifts For Kids',
        subtitle: 'Adorable designs for little ones',
        gradient: 'from-emerald-500/20 via-teal-400/10 to-amber-300/20',
        borderColor: 'border-emerald-200',
        accentColor: 'text-emerald-500',
        bgAccent: 'bg-emerald-50',
        defaultImage: '/images/gifting_kids.png',
    },
];

const OCCASION_CONFIG = [
    {
        key: 'giftingImageBirthday',
        label: 'Gifts for Birthday',
        subtitle: 'Premium gifts for birthdays',
        gradient: 'from-amber-500/20 via-yellow-400/10 to-amber-300/20',
        borderColor: 'border-amber-200',
        accentColor: 'text-amber-500',
        bgAccent: 'bg-amber-50',
        defaultImage: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&q=80',
    },
    {
        key: 'giftingImageAnniversary',
        label: 'Gifts for Anniversary',
        subtitle: 'Perfect tokens of love and marriage',
        gradient: 'from-purple-500/20 via-pink-400/10 to-amber-300/20',
        borderColor: 'border-purple-200',
        accentColor: 'text-purple-500',
        bgAccent: 'bg-purple-50',
        defaultImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=600&q=80',
    },
    {
        key: 'giftingImageWedding',
        label: 'Gifts for Wedding',
        subtitle: 'Auspicious collections for weddings',
        gradient: 'from-red-500/20 via-orange-400/10 to-amber-300/20',
        borderColor: 'border-red-200',
        accentColor: 'text-red-500',
        bgAccent: 'bg-red-50',
        defaultImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
    },
    {
        key: 'giftingImageFestival',
        label: 'Gifts for Festival',
        subtitle: 'Golden highlights for festivals',
        gradient: 'from-teal-500/20 via-emerald-400/10 to-amber-300/20',
        borderColor: 'border-teal-200',
        accentColor: 'text-teal-500',
        bgAccent: 'bg-teal-50',
        defaultImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&q=80',
    },
];

export default function GiftingSettingsManager() {
    const [images, setImages] = useState<Record<string, string>>({
        giftingImageHer: '',
        giftingImageHim: '',
        giftingImageKids: '',
        giftingImageBirthday: '',
        giftingImageAnniversary: '',
        giftingImageWedding: '',
        giftingImageFestival: ''
    });

    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState<string | null>(null);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const fileInputRefs: Record<string, React.RefObject<HTMLInputElement | null>> = {
        giftingImageHer: useRef<HTMLInputElement>(null),
        giftingImageHim: useRef<HTMLInputElement>(null),
        giftingImageKids: useRef<HTMLInputElement>(null),
        giftingImageBirthday: useRef<HTMLInputElement>(null),
        giftingImageAnniversary: useRef<HTMLInputElement>(null),
        giftingImageWedding: useRef<HTMLInputElement>(null),
        giftingImageFestival: useRef<HTMLInputElement>(null),
    };

    const showToast = (message: string, type: 'success' | 'error') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const fetchSettings = async () => {
        setLoading(true);
        try {
            const keys = [
                'giftingImageHer', 
                'giftingImageHim', 
                'giftingImageKids',
                'giftingImageBirthday',
                'giftingImageAnniversary',
                'giftingImageWedding',
                'giftingImageFestival'
            ];
            const newImages: Record<string, string> = {};

            for (const key of keys) {
                try {
                    const res = await fetch(`http://localhost:5000/api/settings/${key}`);
                    if (res.ok) {
                        const data = await res.json();
                        newImages[key] = data.value || '';
                    } else {
                        newImages[key] = '';
                    }
                } catch {
                    newImages[key] = '';
                }
            }
            setImages(newImages);
        } catch (err) {
            console.error('Failed to fetch settings:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    const handleFileUpload = async (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            showToast('Please select a valid image file (JPG, PNG, WebP).', 'error');
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            showToast('Image must be under 10MB.', 'error');
            return;
        }

        const formData = new FormData();
        formData.append('image', file);

        setUploading(key);
        try {
            const token = localStorage.getItem('soni_token');

            // 1. Upload image to get URL
            const uploadRes = await fetch('http://localhost:5000/api/upload-image', {
                method: 'POST',
                body: formData
            });
            const uploadData = await uploadRes.json();

            if (!uploadRes.ok) {
                throw new Error(uploadData.message || 'Image upload failed');
            }

            const imageUrl = uploadData.imageUrl;

            // 2. Save URL to settings
            const saveRes = await fetch(`http://localhost:5000/api/settings/${key}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ value: imageUrl })
            });

            if (saveRes.ok) {
                setImages(prev => ({ ...prev, [key]: imageUrl }));
                showToast('Image updated successfully!', 'success');
            } else {
                throw new Error('Failed to save setting');
            }
        } catch (err: any) {
            console.error(err);
            showToast(err.message || 'Error updating image.', 'error');
        } finally {
            setUploading(null);
            const ref = fileInputRefs[key]?.current;
            if (ref) ref.value = '';
        }
    };

    const getImageSrc = (key: string, defaultImage: string) => {
        const customUrl = images[key];
        if (customUrl) {
            return `http://localhost:5000${customUrl}`;
        }
        return defaultImage;
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-500">
            {/* Toast */}
            {toast && (
                <div className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white text-sm font-bold tracking-wide transition-all animate-in slide-in-from-top-2 duration-300 ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
                    {toast.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <XCircle className="w-5 h-5 shrink-0" />}
                    {toast.message}
                </div>
            )}

            {/* Premium Header */}
            <div className="bg-gradient-to-br from-[#111111] via-[#1a1a1a] to-[#2a2416] rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-amber-500/5 to-transparent rounded-full translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-amber-400/30 to-amber-600/20 rounded-2xl flex items-center justify-center border border-amber-400/30 shadow-lg shadow-amber-500/10">
                            <Sparkles className="w-7 h-7 text-amber-400" />
                        </div>
                        <div>
                            <h2 className="font-serif text-3xl bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">Gifting Banners</h2>
                            <p className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase mt-1">Category Image Manager</p>
                        </div>
                    </div>
                    <p className="text-white/50 text-sm max-w-xl leading-relaxed mt-4">
                        Upload custom images for the <strong className="text-amber-400/80">Her</strong>, <strong className="text-amber-400/80">Him</strong>, and <strong className="text-amber-400/80">Kids</strong> gifting categories. These will appear on the storefront's Gifting section.
                    </p>
                </div>
            </div>

            {/* Category and Occasion Cards */}
            {loading ? (
                <div className="bg-white rounded-3xl p-20 flex flex-col items-center justify-center border border-gray-100 shadow-sm">
                    <Loader2 className="w-10 h-10 animate-spin mb-4 text-amber-500" />
                    <p className="text-gray-500 font-medium">Loading current images...</p>
                </div>
            ) : (
                <div className="space-y-12">
                    {/* Category Section */}
                    <div>
                        <h3 className="font-serif text-2xl text-gray-800 mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-6 bg-amber-500 rounded-full" />
                            Gifts by Recipient (Category Banners)
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {CATEGORY_CONFIG.map(cat => {
                                const isUploading = uploading === cat.key;
                                const currentImage = images[cat.key];
                                const imageSrc = getImageSrc(cat.key, cat.defaultImage);

                                return (
                                    <div
                                        key={cat.key}
                                        className={`bg-gradient-to-br ${cat.gradient} rounded-3xl p-1 shadow-lg hover:shadow-xl transition-shadow duration-500`}
                                    >
                                        <div className="bg-white rounded-[1.35rem] p-6 h-full flex flex-col">
                                            {/* Card Header */}
                                            <div className="mb-5">
                                                <h4 className="font-serif text-xl text-gray-800">{cat.label}</h4>
                                                <p className="text-xs text-gray-400 mt-1">{cat.subtitle}</p>
                                            </div>

                                            {/* Image Preview */}
                                            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-inner border-2 border-gray-100 group mb-5">
                                                <img
                                                    src={imageSrc}
                                                    alt={cat.label}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                />
                                                {/* Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-end pb-4">
                                                    <span className="text-white text-[10px] font-black tracking-[0.3em] uppercase">
                                                        {currentImage ? 'Custom Image' : 'Default Image'}
                                                    </span>
                                                </div>
                                                {/* Status badge */}
                                                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase shadow-lg ${currentImage ? 'bg-emerald-500 text-white' : 'bg-white/90 text-gray-500'}`}>
                                                    {currentImage ? '● LIVE' : '● DEFAULT'}
                                                </div>
                                            </div>

                                            {/* Upload Button */}
                                            <button
                                                onClick={() => !isUploading && fileInputRefs[cat.key]?.current?.click()}
                                                disabled={isUploading}
                                                className={`w-full py-4 rounded-2xl font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 ${
                                                    isUploading
                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                        : 'bg-gradient-to-r from-gray-900 to-gray-700 text-white hover:from-amber-500 hover:to-amber-600 hover:shadow-lg hover:shadow-amber-500/20 active:scale-[0.98]'
                                                }`}
                                            >
                                                {isUploading ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                        UPLOADING...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Upload className="w-4 h-4" />
                                                        {currentImage ? 'CHANGE IMAGE' : 'UPLOAD IMAGE'}
                                                    </>
                                                )}
                                            </button>
                                            <input
                                                type="file"
                                                ref={fileInputRefs[cat.key] as any}
                                                onChange={(e) => handleFileUpload(cat.key, e)}
                                                className="hidden"
                                                accept="image/jpeg,image/png,image/webp"
                                            />

                                            {/* Info text */}
                                            <p className="text-[10px] text-gray-400 text-center mt-3 tracking-wide">
                                                JPG, PNG, WebP • Max 10MB
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Occasion Section */}
                    <div>
                        <h3 className="font-serif text-2xl text-gray-800 mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-6 bg-amber-500 rounded-full" />
                            Gifts by Occasion (Occasion Banners)
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {OCCASION_CONFIG.map(occ => {
                                const isUploading = uploading === occ.key;
                                const currentImage = images[occ.key];
                                const imageSrc = getImageSrc(occ.key, occ.defaultImage);

                                return (
                                    <div
                                        key={occ.key}
                                        className={`bg-gradient-to-br ${occ.gradient} rounded-3xl p-1 shadow-lg hover:shadow-xl transition-shadow duration-500`}
                                    >
                                        <div className="bg-white rounded-[1.35rem] p-6 h-full flex flex-col">
                                            {/* Card Header */}
                                            <div className="mb-5">
                                                <h4 className="font-serif text-xl text-gray-800">{occ.label}</h4>
                                                <p className="text-xs text-gray-400 mt-1">{occ.subtitle}</p>
                                            </div>

                                            {/* Image Preview */}
                                            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-inner border-2 border-gray-100 group mb-5">
                                                <img
                                                    src={imageSrc}
                                                    alt={occ.label}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                />
                                                {/* Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-end pb-4">
                                                    <span className="text-white text-[10px] font-black tracking-[0.3em] uppercase">
                                                        {currentImage ? 'Custom Image' : 'Default Image'}
                                                    </span>
                                                </div>
                                                {/* Status badge */}
                                                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase shadow-lg ${currentImage ? 'bg-emerald-500 text-white' : 'bg-white/90 text-gray-500'}`}>
                                                    {currentImage ? '● LIVE' : '● DEFAULT'}
                                                </div>
                                            </div>

                                            {/* Upload Button */}
                                            <button
                                                onClick={() => !isUploading && fileInputRefs[occ.key]?.current?.click()}
                                                disabled={isUploading}
                                                className={`w-full py-4 rounded-2xl font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 ${
                                                    isUploading
                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                        : 'bg-gradient-to-r from-gray-900 to-gray-700 text-white hover:from-amber-500 hover:to-amber-600 hover:shadow-lg hover:shadow-amber-500/20 active:scale-[0.98]'
                                                }`}
                                            >
                                                {isUploading ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                        UPLOADING...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Upload className="w-4 h-4" />
                                                        {currentImage ? 'CHANGE IMAGE' : 'UPLOAD IMAGE'}
                                                    </>
                                                )}
                                            </button>
                                            <input
                                                type="file"
                                                ref={fileInputRefs[occ.key] as any}
                                                onChange={(e) => handleFileUpload(occ.key, e)}
                                                className="hidden"
                                                accept="image/jpeg,image/png,image/webp"
                                            />

                                            {/* Info text */}
                                            <p className="text-[10px] text-gray-400 text-center mt-3 tracking-wide">
                                                JPG, PNG, WebP • Max 10MB
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Info Banner */}
            <div className="bg-amber-50/50 border border-amber-200/50 rounded-2xl p-6 flex items-center gap-5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <RefreshCw className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                    <p className="text-sm font-bold text-gray-700">Changes are instant</p>
                    <p className="text-xs text-gray-400 mt-0.5">Uploaded images will appear on the storefront immediately after upload. No restart needed.</p>
                </div>
            </div>
        </div>
    );
}
