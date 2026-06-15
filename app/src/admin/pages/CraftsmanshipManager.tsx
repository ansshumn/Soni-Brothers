import React, { useState, useEffect, useRef } from 'react';
import { Upload, X, CheckCircle, XCircle, Loader2, PlayCircle, Trash2 } from 'lucide-react';

export default function CraftsmanshipManager() {
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const showToast = (message: string, type: 'success' | 'error') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const fetchVideoSetting = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/settings/craftsmanshipVideo');
            if (res.ok) {
                const data = await res.json();
                setVideoUrl(data.value);
            } else {
                setVideoUrl(null);
            }
        } catch (err) {
            console.error('Failed to fetch video setting:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVideoSetting();
    }, []);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Basic validation
        if (!file.type.startsWith('video/')) {
            showToast('Please select a valid video file.', 'error');
            return;
        }

        const formData = new FormData();
        formData.append('video', file);

        setSubmitting(true);
        try {
            const token = localStorage.getItem('soni_token');
            const res = await fetch('http://localhost:5000/api/settings/upload-video', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                    // Do NOT set Content-Type, fetch sets it automatically with the boundary for FormData
                },
                body: formData
            });

            const data = await res.json();

            if (res.ok) {
                setVideoUrl(data.url);
                showToast('Video uploaded successfully!', 'success');
            } else {
                showToast(data.message || 'Upload failed.', 'error');
            }
        } catch (err) {
            console.error(err);
            showToast('Network error during upload.', 'error');
        } finally {
            setSubmitting(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to remove the Craftsmanship video?')) return;
        setDeleting(true);
        try {
            const token = localStorage.getItem('soni_token');
            const res = await fetch('http://localhost:5000/api/settings/upload-video', {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                setVideoUrl(null);
                showToast('Video removed successfully!', 'success');
            } else {
                showToast('Failed to remove video.', 'error');
            }
        } catch (err) {
            showToast('Network error.', 'error');
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="space-y-6">
            {toast && (
                <div className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl text-white text-sm font-medium transition-all animate-in slide-in-from-top-2 duration-300 ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
                    {toast.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <XCircle className="w-5 h-5 shrink-0" />}
                    {toast.message}
                </div>
            )}

            {/* Header */}
            <div className="bg-gradient-to-br from-[#111111] via-[#1a1a1a] to-[#2a2416] rounded-2xl p-8 text-white relative overflow-hidden shadow-2xl">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gold/20 rounded-2xl flex items-center justify-center border border-gold/30">
                        <PlayCircle className="w-6 h-6 text-gold" />
                    </div>
                    <h2 className="font-serif text-3xl text-gold">Craftsmanship Video</h2>
                </div>
                <p className="text-white/60 text-sm max-w-lg leading-relaxed">
                    Upload a video that showcases your master artisans at work. This video will appear in the "Hand-finished" (L'Atelier) section on the homepage instead of the static image.
                </p>
            </div>

            {/* Upload & Preview Area */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-10 h-10 animate-spin mb-4 text-gold" />
                        <p className="text-warm-gray font-medium">Checking current video...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        
                        {/* Uploader Column */}
                        <div>
                            <h3 className="font-serif text-2xl text-charcoal mb-2">Upload New Video</h3>
                            <p className="text-warm-gray text-sm mb-6">Supported formats: MP4, WebM, MOV. Recommended size: under 50MB.</p>
                            
                            <div 
                                onClick={() => !submitting && fileInputRef.current?.click()}
                                className={`border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[300px] ${
                                    submitting ? 'border-gray-200 bg-gray-50 opacity-70 pointer-events-none' : 'border-gold/30 bg-gold/5 hover:bg-gold/10'
                                }`}
                            >
                                {submitting ? (
                                    <>
                                        <Loader2 className="w-12 h-12 animate-spin text-gold mb-4" />
                                        <p className="text-lg font-bold text-charcoal">Uploading Video...</p>
                                        <p className="text-sm text-warm-gray mt-2">Please do not close this page.</p>
                                    </>
                                ) : (
                                    <>
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform">
                                            <Upload className="w-8 h-8 text-gold" />
                                        </div>
                                        <p className="text-lg font-bold text-charcoal mb-1">Click to select video</p>
                                        <p className="text-sm text-warm-gray">or drag and drop your file here</p>
                                    </>
                                )}
                            </div>
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleFileUpload} 
                                className="hidden" 
                                accept="video/mp4,video/webm,video/quicktime" 
                            />
                        </div>

                        {/* Preview Column */}
                        <div>
                            <h3 className="font-serif text-2xl text-charcoal mb-6 flex items-center justify-between">
                                Current Live Video
                                {videoUrl && (
                                    <button 
                                        onClick={handleDelete}
                                        disabled={deleting}
                                        className="text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                                    >
                                        {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                        Remove
                                    </button>
                                )}
                            </h3>
                            
                            <div className="bg-gray-100 rounded-3xl overflow-hidden aspect-[16/11] flex items-center justify-center relative border border-gray-200 shadow-inner">
                                {videoUrl ? (
                                    <video 
                                        src={videoUrl} 
                                        controls 
                                        autoPlay 
                                        loop 
                                        muted 
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="text-center p-8">
                                        <PlayCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                        <p className="text-gray-500 font-medium">No video currently active.</p>
                                        <p className="text-gray-400 text-sm mt-1">The static image is being shown on the storefront.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}
