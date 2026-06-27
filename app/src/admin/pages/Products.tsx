import React, { useState, useEffect, useRef } from 'react';
import { Search, Plus, Filter, Edit, Trash2, X, Image as ImageIcon, Upload, Loader2 } from 'lucide-react';

export default function Products({ filterGender, filterCategory }: { filterGender?: 'her' | 'him', filterCategory?: string }) {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [submitting, setSubmitting] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Gold',
        subcategory: '',
        metal: '22K Gold',
        stock: '1',
        weight: '',
        size: '',
        purity: '22K',
        tags: '',
        image: '',
        isNewArrival: false,
        giftFor: '',
        occasion: '',
    });



    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const form = new FormData();
        form.append('image', file);
        try {
            const res = await fetch(`/api/upload-image`, {
                method: 'POST',
                body: form,
            });
            const data = await res.json();
            if (res.ok && data.imageUrl) {
                setFormData({ ...formData, image: data.imageUrl });
            } else {
                console.error('Upload response error:', data);
                alert('Image upload failed: ' + (data.message || 'Unknown error'));
            }
        } catch (err) {
            console.error('Upload network error:', err);
            alert('Error uploading image. Make sure the server is running.');
        }
    };

    const fetchProducts = async (term = '') => {
        setLoading(true);
        try {
            const url = term 
                ? `/api/products?search=${term}&limit=50`
                : `/api/products?limit=300`;
            const res = await fetch(url);
            const data = await res.json();
            if (res.ok) {
                let fetched = data.products || [];
                // Apply gender filter if provided
                if (filterGender) {
                    fetched = fetched.filter((p: any) => p.gender === filterGender || p.category === 'Dailywear');
                }
                // Apply category filter if provided
                if (filterCategory) {
                    fetched = fetched.filter((p: any) => {
                        if (filterCategory === 'Dailywear') {
                            const isDaily = p.category === 'Dailywear' ||
                                (p.subcategory && p.subcategory.toLowerCase().includes('dailywear')) ||
                                (p.subcategory && p.subcategory.toLowerCase().includes('daily wear')) ||
                                (p.tags && p.tags.some((t: string) => t.toLowerCase().includes('dailywear') || t.toLowerCase().includes('daily wear'))) ||
                                (p.name && p.name.toLowerCase().includes('daily wear'));
                            return isDaily;
                        }
                        const cat = filterCategory.toLowerCase();
                        return p.category?.toLowerCase() === cat;
                    });
                }
                setProducts(fetched);
            }
        } catch (err) {
            console.error('Error fetching admin products:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchProducts(searchTerm);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, filterGender, filterCategory]);

    const openAddModal = () => {
        setEditingProduct(null);
        setFormData({
            name: '',
            description: '',
            price: '',
            category: 'Gold',
            subcategory: '',
            metal: '22K Gold',
            stock: '1',
            weight: '',
            size: '',
            purity: '22K',
            tags: '',
            image: '',
            isNewArrival: false,
            giftFor: '',
            occasion: '',
        });
        setIsAddModalOpen(true);
    };

    const openEditModal = (product: any) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price.toString(),
            category: product.category,
            subcategory: product.subcategory,
            metal: product.metal,
            stock: product.stock.toString(),
            weight: product.weight?.toString() || '',
            size: product.size?.toString() || '',
            purity: (product.purity || product.metal?.split(' ')[0] || '22K').toString(),
            tags: product.tags?.join(', ') || '',
            image: product.images?.[0] || product.image || '',
            isNewArrival: product.isNewArrival || false,
            giftFor: product.giftFor || '',
            occasion: product.occasion?.join(', ') || '',
        });
        setIsAddModalOpen(true);
    };

    const deleteProduct = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            const token = localStorage.getItem('soni_token');
            const res = await fetch(`/api/products/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                alert('Product deleted successfully');
                fetchProducts(searchTerm);
            } else {
                alert('Failed to delete product');
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const token = localStorage.getItem('soni_token');
            const productData = {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
                weight: Number(formData.weight) || 0,
                size: formData.size,
                tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
                images: formData.image ? [formData.image] : [],
                isNewArrival: formData.isNewArrival,
                giftFor: formData.giftFor || undefined,
                occasion: formData.occasion.split(',').map(o => o.trim()).filter(o => o),
            };

            const url = editingProduct 
                ? `/api/products/${editingProduct._id}`
                : `/api/products`;
            
            const method = editingProduct ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(productData)
            });

            if (res.ok) {
                alert(`Product ${editingProduct ? 'updated' : 'created'} successfully`);
                setIsAddModalOpen(false);
                fetchProducts(searchTerm);
            } else {
                const errData = await res.json();
                alert(`Error: ${errData.message}`);
            }
        } catch (err) {
            console.error(err);
            alert('Something went wrong. Please check your connection.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-[#E8E0D0] rounded-lg text-sm focus:outline-none focus:border-gold"
                        />
                    </div>
                </div>
                <button
                    onClick={openAddModal}
                    className="w-full sm:w-auto px-5 py-2.5 bg-gold hover:bg-gold-dark text-white text-sm font-bold tracking-widest rounded-lg flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                    <Plus className="w-4 h-4" /> ADD PRODUCT
                </button>
            </div>

            <div className="bg-white border border-[#E8E0D0] rounded-xl shadow-sm overflow-hidden auto-rows-max">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-charcoal whitespace-nowrap">
                        <thead className="bg-[#fcfaf5] text-warm-gray border-b border-[#E8E0D0]">
                            <tr>
                                <th className="px-6 py-4 font-medium w-16">Image</th>
                                <th className="px-6 py-4 font-medium">Product Details</th>
                                <th className="px-6 py-4 font-medium">Category</th>

                                <th className="px-6 py-4 font-medium">Price</th>
                                <th className="px-6 py-4 font-medium">Stock</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E8E0D0]">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-warm-gray">
                                        <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                                        Loading products...
                                    </td>
                                </tr>
                            ) : products.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-warm-gray">No products found. Add a new product to get started!</td>
                                </tr>
                            ) : (
                                products.map((product) => (
                                    <tr key={product._id} className="hover:bg-cream transition-colors group">
                                        <td className="px-6 py-3">
                                            <div className="w-12 h-12 rounded-md overflow-hidden bg-white flex items-center justify-center border border-[#E8E0D0] shadow-sm">
                                                <img
                                                    src={product.images?.[0] || product.image || 'https://via.placeholder.com/40'}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40';
                                                    }}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-6 py-3">
                                            <p className="font-serif text-charcoal font-medium text-base">{product.name}</p>
                                            <p className="text-xs text-warm-gray mt-0.5">{product.subcategory || 'General'}</p>
                                        </td>
                                        <td className="px-6 py-3">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${product.category === 'Gold' ? 'bg-gold/10 text-gold border border-gold/20' :
                                                product.category === 'Silver' ? 'bg-gray-100 text-gray-700 border border-gray-200' :
                                                    'bg-blue-50 text-blue-700 border border-blue-200'
                                                }`}>
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 font-medium">
                                            ₹{(product.price).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-3">
                                            {product.stock < 5 ? (
                                                <span className="text-red-500 font-bold">{product.stock} (Low)</span>
                                            ) : (
                                                <span className="text-green-600 font-medium">{product.stock} In Stock</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-3 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button 
                                                    onClick={() => openEditModal(product)}
                                                    className="p-2 text-warm-gray hover:text-gold transition-colors bg-white hover:bg-[#fcfaf5] rounded-lg border border-transparent hover:border-gold/30"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => deleteProduct(product._id)} className="p-2 text-warm-gray hover:text-red-500 transition-colors bg-white hover:bg-red-50 rounded-lg border border-transparent hover:border-red-200">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-8 relative">
                        <div className="flex items-center justify-between p-6 border-b border-light-gray/20">
                            <h2 className="font-serif text-2xl text-charcoal">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                            <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-warm-gray transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <div className="lg:col-span-2 space-y-6">
                                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                        <h3 className="text-sm font-bold uppercase tracking-widest text-charcoal mb-4">1. Basic Information</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm text-charcoal mb-1">Product Name *</label>
                                                <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="e.g. 22K Gold Antique Necklace" />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-charcoal mb-1">Description</label>
                                                <textarea rows={4} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="Product detailed description..."></textarea>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm text-charcoal mb-1">Category *</label>
                                                    <select required value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold bg-white">
                                                        <option value="Gold">Gold</option>
                                                        <option value="Silver">Silver</option>
                                                        <option value="1Gram">1 Gram Gold</option>
                                                        <option value="GemStone">Gem Stone</option>
                                                        <option value="Gifting">Gifting</option>
                                                        <option value="Wedding">Wedding</option>
                                                        <option value="ForHer">For Her</option>
                                                        <option value="ForHim">For Him</option>
                                                        <option value="Dailywear">Dailywear</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm text-charcoal mb-1">Subcategory *</label>
                                                    <input type="text" required value={formData.subcategory} onChange={e => setFormData({ ...formData, subcategory: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="e.g. Necklaces" />
                                                </div>
                                            </div>
                                            {formData.category === 'Gifting' && (
                                                <div className="grid grid-cols-2 gap-4 p-4 bg-gold/5 rounded-lg border border-gold/10 animate-in fade-in duration-300">
                                                    <div>
                                                        <label className="block text-sm text-charcoal mb-1 font-bold">Gifting Recipient *</label>
                                                        <select value={formData.giftFor} onChange={e => setFormData({ ...formData, giftFor: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold bg-white">
                                                            <option value="">-- Select Recipient --</option>
                                                            <option value="Her">Her</option>
                                                            <option value="Him">Him</option>
                                                            <option value="Kids">Kids</option>
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm text-charcoal mb-1 font-bold">Occasion (e.g., Birthday, Wedding) *</label>
                                                        <input type="text" value={formData.occasion} onChange={e => setFormData({ ...formData, occasion: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="e.g. Birthday, Anniversary" />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* 2. Pricing & Inventory */}
                                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                        <h3 className="text-sm font-bold uppercase tracking-widest text-charcoal mb-4">2. Pricing & Inventory</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm text-charcoal mb-1">Price (₹) *</label>
                                                <input type="number" min="0" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="9999" />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-charcoal mb-1">Stock Quantity *</label>
                                                <input type="number" min="0" required value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="10" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* 3. Specifications */}
                                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                        <h3 className="text-sm font-bold uppercase tracking-widest text-charcoal mb-4">3. Specifications</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm text-charcoal mb-1">Metal</label>
                                                <input type="text" value={formData.metal} onChange={e => setFormData({ ...formData, metal: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-charcoal mb-1">Purity</label>
                                                <input type="text" value={formData.purity} onChange={e => setFormData({ ...formData, purity: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-charcoal mb-1">Weight (g)</label>
                                                <input type="number" step="0.01" value={formData.weight} onChange={e => setFormData({ ...formData, weight: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-charcoal mb-1">Size (e.g., 25x30 cm)</label>
                                                <input type="text" value={formData.size} onChange={e => setFormData({ ...formData, size: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="e.g. 25x30 cm" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column: Images & Meta */}
                                <div className="space-y-6">
                                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                        <h3 className="text-sm font-bold uppercase tracking-widest text-charcoal mb-4">Images</h3>
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className="border-2 border-dashed border-gold/30 rounded-xl p-4 flex flex-col items-center justify-center text-center bg-white aspect-square cursor-pointer hover:bg-gold/5 transition-all group overflow-hidden relative"
                                        >
                                            {formData.image ? (
                                                <img src={formData.image} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                                            ) : (
                                                <>
                                                    <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-4 group-hover:scale-110 transition-transform">
                                                        <Upload className="w-6 h-6" />
                                                    </div>
                                                    <p className="text-sm font-medium text-charcoal">Click to Upload Image</p>
                                                    <p className="text-[10px] text-warm-gray mt-1">Select from computer</p>
                                                </>
                                            )}
                                        </div>
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleFileChange}
                                            className="hidden"
                                            accept="image/*"
                                        />
                                        <div className="mt-4">
                                            <label className="block text-sm text-charcoal mb-1">Or Image URL</label>
                                            <input type="text" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="/images/... or https://..." />
                                            <p className="text-xs text-warm-gray mt-2">Upload an image above or paste a URL here.</p>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                        <h3 className="text-sm font-bold uppercase tracking-widest text-charcoal mb-4">Tags & SEO</h3>
                                        <div>
                                            <label className="block text-sm text-charcoal mb-1">Search Tags (comma separated)</label>
                                            <input type="text" value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gold" placeholder="bridal, heavy, traditional" />
                                        </div>
                                    </div>

                                    {/* Visibility Flags */}
                                    <div className="bg-gradient-to-br from-gold/5 to-gold/10 p-6 rounded-xl border border-gold/20">
                                        <h3 className="text-sm font-bold uppercase tracking-widest text-charcoal mb-4">🏠 Home Page Display</h3>
                                        <label className="flex items-start gap-3 cursor-pointer group">
                                            <div className="relative mt-0.5">
                                                <input
                                                    type="checkbox"
                                                    id="isNewArrival"
                                                    checked={formData.isNewArrival}
                                                    onChange={e => setFormData({ ...formData, isNewArrival: e.target.checked })}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-200 peer-checked:bg-gold rounded-full transition-colors duration-200"></div>
                                                <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 peer-checked:translate-x-5"></div>
                                            </div>
                                            <div>
                                                <span className="block text-sm font-bold text-charcoal group-hover:text-gold transition-colors">New Arrivals Section</span>
                                                <span className="block text-xs text-warm-gray mt-0.5">Show this product in the New Arrivals banner on the Home Page. Add as many as you want!</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-8 pt-6 border-t border-light-gray/20 flex items-center justify-end gap-4">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-6 py-3 text-charcoal font-bold hover:bg-gray-100 rounded-full transition-colors">CANCEL</button>
                                <button type="submit" disabled={submitting} className="px-8 py-3 bg-gold hover:bg-gold-dark text-white font-bold tracking-widest uppercase rounded-full transition-colors shadow-lg disabled:opacity-50 flex items-center gap-2">
                                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                                    {editingProduct ? 'UPDATE PRODUCT' : 'SAVE PRODUCT'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
