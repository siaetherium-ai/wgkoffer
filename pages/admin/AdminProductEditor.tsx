
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Upload, X, Plus, Image as ImageIcon, Box, List, FileText } from 'lucide-react';
import { StorageService } from '../../services/storage';
import { Product } from '../../types';
import { BRANDS, CONDITIONS, SIZES } from '../../constants';

const EMPTY_PRODUCT: Product = {
  id: '',
  name: '',
  brand: 'Nike',
  category: 'Lifestyle',
  base_price: 0,
  price: 0,
  market_value: 0,
  authenticity_score: 100,
  price_history: [],
  images: [],
  variants: [],
  sizes: [],
  condition: 'New',
  color: '',
  sku: '',
  is_featured: false,
  description: '',
  slug: '',
  trending_score: 0,
  tags: [],
  status: 'draft',
  created_at: '',
  updated_at: ''
};

export const AdminProductEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id || id === 'new';
  
  const [formData, setFormData] = useState<Product>(EMPTY_PRODUCT);
  const [activeTab, setActiveTab] = useState<'general' | 'variants' | 'media' | 'meta'>('general');
  const [newImageUrl, setNewImageUrl] = useState('');

  useEffect(() => {
    if (!isNew && id) {
      const product = StorageService.getProduct(id);
      if (product) {
        setFormData(product);
      } else {
        alert('Producto no encontrado');
        navigate('/admin/inventory');
      }
    } else {
      // Initialize with all sizes 0 stock for new product
      const initialVariants = SIZES.map(s => ({ 
          id: `v_new_${s}`, 
          product_id: '', 
          size: s, 
          stock_quantity: 0, 
          reserved_quantity: 0,
          low_stock_threshold: 1,
          sku: '', 
          price_adjustment: 0 
      }));
      setFormData(prev => ({ 
          ...prev, 
          variants: initialVariants,
          sizes: initialVariants.map(v => ({ size: v.size, stock: 0 })),
          id: `new-${Date.now()}` 
      }));
    }
  }, [id, isNew, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'number') {
        const numVal = parseFloat(value) || 0;
        setFormData(prev => ({ ...prev, [name]: numVal }));
        if (name === 'price') setFormData(prev => ({ ...prev, base_price: numVal }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSizeChange = (sizeName: string, stock: number) => {
    setFormData(prev => {
      const newVariants = [...prev.variants];
      const existingIndex = newVariants.findIndex(v => v.size === sizeName);
      
      if (existingIndex >= 0) {
        newVariants[existingIndex].stock_quantity = stock;
      } else {
        newVariants.push({ 
            id: `v_${prev.id}_${sizeName}`,
            product_id: prev.id,
            size: sizeName, 
            stock_quantity: stock, 
            reserved_quantity: 0,
            low_stock_threshold: 1,
            sku: `${prev.sku}-${sizeName}`, 
            price_adjustment: 0
        });
      }
      return { 
          ...prev, 
          variants: newVariants,
          sizes: newVariants.map(v => ({ size: v.size, stock: v.stock_quantity }))
      };
    });
  };

  const addImage = () => {
    if (newImageUrl) {
      setFormData(prev => ({ ...prev, images: [...prev.images, newImageUrl] }));
      setNewImageUrl('');
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveProduct(formData);
    alert('Producto guardado correctamente');
    navigate('/admin/inventory');
  };

  return (
    <form onSubmit={handleSubmit} className="pb-20 min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-white pt-4 pb-4 border-b border-gray-200 px-8 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
            <button type="button" onClick={() => navigate('/admin/inventory')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <div>
                <h1 className="text-xl font-bold text-gray-900">{isNew ? 'Nuevo Producto' : 'Editar Producto'}</h1>
                <p className="text-xs text-gray-500 font-mono">{isNew ? 'Draft' : `ID: ${formData.id}`}</p>
            </div>
        </div>
        <div className="flex gap-3">
            <select 
                name="status" 
                value={formData.status} 
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 rounded px-3 py-2 text-sm font-bold text-gray-700"
            >
                <option value="draft">Borrador</option>
                <option value="active">Publicado</option>
                <option value="archived">Archivado</option>
            </select>
            <button 
                type="submit" 
                className="bg-brand-black text-white px-6 py-2 rounded font-bold uppercase tracking-wider hover:bg-gray-800 flex items-center gap-2 shadow-md transition-all"
            >
                <Save size={18} /> Guardar
            </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="flex gap-8">
            {/* Sidebar Navigation */}
            <div className="w-64 flex-shrink-0">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden sticky top-32">
                    {[
                        { id: 'general', label: 'Información General', icon: FileText },
                        { id: 'variants', label: 'Inventario & Tallas', icon: Box },
                        { id: 'media', label: 'Multimedia', icon: ImageIcon },
                        { id: 'meta', label: 'SEO & Metadata', icon: List }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`w-full flex items-center gap-3 px-4 py-4 text-sm font-medium transition-colors border-l-4 ${
                                activeTab === tab.id 
                                ? 'border-brand-black bg-gray-50 text-brand-black' 
                                : 'border-transparent text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 space-y-6">
                
                {activeTab === 'general' && (
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 animate-fade-in">
                        <h2 className="text-lg font-bold mb-6 pb-4 border-b border-gray-100">Datos Principales</h2>
                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <div className="col-span-2">
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Nombre del Modelo</label>
                                <input name="name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 p-3 rounded focus:border-brand-black outline-none" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Marca</label>
                                <select name="brand" value={formData.brand} onChange={handleChange} className="w-full border border-gray-300 p-3 rounded bg-white">
                                    {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">SKU (Master)</label>
                                <input name="sku" value={formData.sku} onChange={handleChange} className="w-full border border-gray-300 p-3 rounded focus:border-brand-black outline-none font-mono" required />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-6 mb-6">
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Precio Venta ($)</label>
                                <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full border border-gray-300 p-3 rounded font-bold text-lg" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Valor Mercado ($)</label>
                                <input type="number" name="market_value" value={formData.market_value} onChange={handleChange} className="w-full border border-gray-300 p-3 rounded bg-gray-50" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Costo ($)</label>
                                <input type="number" name="cost_price" value={formData.cost_price || 0} onChange={handleChange} className="w-full border border-gray-300 p-3 rounded bg-gray-50" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Descripción (HTML/Markdown)</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows={6} className="w-full border border-gray-300 p-3 rounded resize-y font-mono text-sm" />
                        </div>
                    </div>
                )}

                {activeTab === 'variants' && (
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 animate-fade-in">
                        <h2 className="text-lg font-bold mb-6 pb-4 border-b border-gray-100">Gestión de Stock</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {SIZES.map((size) => {
                                const variant = formData.variants?.find(v => v.size === size);
                                const currentStock = variant?.stock_quantity || 0;
                                return (
                                    <div key={size} className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-all bg-gray-50">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-bold text-sm bg-white border px-2 py-1 rounded shadow-sm">{size.replace('US ', '')}</span>
                                            <span className="text-[10px] text-gray-400 font-mono">
                                                {variant?.sku || 'NO-SKU'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <label className="text-[10px] font-bold uppercase text-gray-500">Qty</label>
                                            <input 
                                                type="number" 
                                                min="0"
                                                value={currentStock}
                                                onChange={(e) => handleSizeChange(size, parseInt(e.target.value) || 0)}
                                                className={`w-full border rounded p-1 text-center font-bold outline-none ${currentStock > 0 ? 'bg-white border-green-200 text-green-700' : 'bg-gray-100 text-gray-400'}`}
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}

                {activeTab === 'media' && (
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 animate-fade-in">
                        <h2 className="text-lg font-bold mb-6 pb-4 border-b border-gray-100">Galería de Producto</h2>
                        <div className="flex gap-4 mb-6">
                             <input 
                                type="text" 
                                value={newImageUrl} 
                                onChange={(e) => setNewImageUrl(e.target.value)}
                                placeholder="URL de la imagen (https://...)" 
                                className="flex-1 border border-gray-300 p-3 rounded focus:border-brand-black outline-none" 
                            />
                            <button type="button" onClick={addImage} className="bg-gray-900 text-white px-6 rounded font-bold uppercase text-xs tracking-wider hover:bg-black">
                                <Upload size={16} className="mr-2 inline" /> Añadir
                            </button>
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {formData.images.map((img, idx) => (
                                <div key={idx} className="relative group border border-gray-200 rounded-lg overflow-hidden aspect-square bg-gray-50">
                                    <img src={img} alt="" className="w-full h-full object-cover mix-blend-multiply" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                        <button 
                                            type="button" 
                                            onClick={() => removeImage(idx)}
                                            className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                    <div className="absolute bottom-0 left-0 bg-white/90 text-black text-[10px] font-bold uppercase w-full text-center py-1 border-t border-gray-200">
                                        {idx === 0 ? 'Portada' : `Vista ${idx + 1}`}
                                    </div>
                                </div>
                            ))}
                            {formData.images.length === 0 && (
                                <div className="col-span-4 py-12 text-center border-2 border-dashed border-gray-300 rounded-lg text-gray-400">
                                    <ImageIcon size={32} className="mx-auto mb-2 opacity-50" />
                                    <p className="text-sm">No hay imágenes cargadas</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'meta' && (
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 animate-fade-in">
                        <h2 className="text-lg font-bold mb-6 pb-4 border-b border-gray-100">Configuración Avanzada</h2>
                        
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Slug (URL)</label>
                                    <input name="slug" value={formData.slug || ''} onChange={handleChange} className="w-full border border-gray-300 p-3 rounded text-sm text-gray-600 bg-gray-50" placeholder="auto-generado" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Colorway</label>
                                    <input name="color" value={formData.color} onChange={handleChange} className="w-full border border-gray-300 p-3 rounded" />
                                </div>
                            </div>

                            <div className="p-4 bg-yellow-50 rounded border border-yellow-100">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" name="is_featured" checked={formData.is_featured} onChange={(e) => setFormData(prev => ({...prev, is_featured: e.target.checked}))} className="w-5 h-5 accent-brand-black" />
                                    <div>
                                        <span className="block font-bold text-sm text-yellow-900">Producto Destacado</span>
                                        <span className="text-xs text-yellow-700">Aparecerá en el Hero de la página principal.</span>
                                    </div>
                                </label>
                            </div>

                            <div className="p-4 bg-blue-50 rounded border border-blue-100">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" name="isNew" checked={formData.isNew} onChange={(e) => setFormData(prev => ({...prev, isNew: e.target.checked}))} className="w-5 h-5 accent-brand-black" />
                                    <div>
                                        <span className="block font-bold text-sm text-blue-900">Lanzamiento Reciente</span>
                                        <span className="text-xs text-blue-700">Añadir badge "NEW" y priorizar en listas.</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </form>
  );
};
