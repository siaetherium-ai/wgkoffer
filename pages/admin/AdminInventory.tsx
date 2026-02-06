import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Edit, 
  Trash2, 
  Plus, 
  Search, 
  Eye, 
  EyeOff, 
  Filter, 
  MoreHorizontal,
  Download,
  AlertCircle
} from 'lucide-react';
import { StorageService } from '../../services/storage';
import { BRANDS } from '../../constants';

export const AdminInventory = () => {
  const [products, setProducts] = useState(StorageService.getProducts());
  const [searchTerm, setSearchTerm] = useState('');
  const [brandFilter, setBrandFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este producto? Esta acción no se puede deshacer.')) {
      StorageService.deleteProduct(id);
      setProducts(StorageService.getProducts());
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = brandFilter === 'all' || p.brand === brandFilter;
    
    let matchesStock = true;
    const totalStock = p.sizes.reduce((sum, s) => sum + s.stock, 0);
    if (stockFilter === 'low') matchesStock = totalStock < 5;
    if (stockFilter === 'out') matchesStock = totalStock === 0;
    
    return matchesSearch && matchesBrand && matchesStock;
  });

  return (
    <div className="animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold uppercase text-gray-900">Inventario Maestro</h1>
          <p className="text-gray-500 text-sm">Gestión centralizada de {products.length} productos.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded font-bold text-xs uppercase tracking-wider hover:bg-gray-50 flex items-center gap-2">
            <Download size={16} /> Exportar
          </button>
          <Link 
            to="/admin/products/new" 
            className="bg-brand-black text-white px-6 py-2 rounded font-bold text-xs uppercase tracking-wider hover:bg-gray-800 flex items-center gap-2 shadow-lg"
          >
            <Plus size={16} /> Nuevo Producto
          </Link>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white rounded-t-lg border border-gray-200 p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nombre, SKU o color..." 
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-brand-black text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <div className="relative">
            <select 
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="appearance-none bg-white border border-gray-200 text-gray-700 pl-4 pr-10 py-2.5 rounded text-sm font-medium focus:outline-none hover:border-gray-300 cursor-pointer"
            >
              <option value="all">Todas las Marcas</option>
              {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>

          <div className="relative">
             <select 
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="appearance-none bg-white border border-gray-200 text-gray-700 pl-4 pr-10 py-2.5 rounded text-sm font-medium focus:outline-none hover:border-gray-300 cursor-pointer"
            >
              <option value="all">Estado de Stock</option>
              <option value="low">Stock Bajo (&lt; 5)</option>
              <option value="out">Agotado</option>
            </select>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-gray-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Table */}
      <div className="bg-white border-x border-b border-gray-200 rounded-b-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider w-12">
                   <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="p-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Producto</th>
                <th className="p-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">SKU / Marca</th>
                <th className="p-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Inventario Visual</th>
                <th className="p-4 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Precios</th>
                <th className="p-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="p-4 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => {
                const totalStock = product.sizes.reduce((sum, s) => sum + s.stock, 0);
                const hasSizes = product.sizes.some(s => s.stock > 0);
                
                return (
                  <tr key={product.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="p-4">
                       <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded border border-gray-200 overflow-hidden flex-shrink-0">
                            <img src={product.images[0]} alt="" className="w-full h-full object-cover mix-blend-multiply" />
                        </div>
                        <div>
                            <span className="font-bold text-sm text-gray-900 block max-w-[200px] truncate" title={product.name}>{product.name}</span>
                            <div className="flex gap-2 mt-1">
                                {product.isHot && <span className="text-[10px] bg-orange-100 text-orange-700 px-1.5 rounded font-bold">HOT</span>}
                                {product.isNew && <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 rounded font-bold">NEW</span>}
                            </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-mono text-gray-600">{product.sku}</div>
                      <div className="text-xs text-gray-400 font-bold uppercase">{product.brand}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                             <span className={`text-xs font-bold ${totalStock < 3 ? 'text-red-600' : 'text-gray-700'}`}>
                                {totalStock} unid.
                             </span>
                             {totalStock < 3 && <AlertCircle size={12} className="text-red-500" />}
                        </div>
                        {/* Visual Stock Bar for Sizes (Simplified) */}
                        <div className="flex gap-0.5 mt-1 max-w-[150px] flex-wrap">
                            {product.sizes.filter(s => s.stock > 0).slice(0, 6).map(s => (
                                <span key={s.size} className="w-6 h-4 bg-gray-200 text-[9px] flex items-center justify-center rounded-sm text-gray-600" title={`US ${s.size}: ${s.stock}`}>
                                    {s.size.replace('US ', '')}
                                </span>
                            ))}
                            {product.sizes.filter(s => s.stock > 0).length > 6 && (
                                <span className="w-4 h-4 text-[9px] flex items-center justify-center text-gray-400">+</span>
                            )}
                            {!hasSizes && <span className="text-[10px] text-red-400 italic">Sin Stock</span>}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="font-bold text-gray-900">${product.price.toLocaleString()}</div>
                      <div className="text-xs text-gray-400">
                         {product.costPrice ? `Costo: $${product.costPrice}` : 'Margen: --'}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                       <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                           product.status === 'draft' 
                           ? 'bg-gray-100 text-gray-600 border-gray-200' 
                           : 'bg-green-50 text-green-700 border-green-100'
                       }`}>
                           {product.status === 'draft' ? <EyeOff size={10} /> : <Eye size={10} />}
                           {product.status === 'draft' ? 'Borrador' : 'Activo'}
                       </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                        <Link 
                          to={`/admin/products/${product.id}`}
                          className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Editar"
                        >
                          <Edit size={16} />
                        </Link>
                        <button 
                            className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
                            title="Opciones"
                        >
                            <MoreHorizontal size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="p-12 text-center">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="text-gray-400" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No se encontraron productos</h3>
                <p className="text-gray-500 text-sm mt-1">Intenta ajustar los filtros o tu búsqueda.</p>
                <button 
                    onClick={() => {setSearchTerm(''); setBrandFilter('all'); setStockFilter('all');}}
                    className="mt-4 text-brand-red font-bold text-sm hover:underline"
                >
                    Limpiar filtros
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};