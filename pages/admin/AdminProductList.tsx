import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Plus, Search, Eye, EyeOff } from 'lucide-react';
import { StorageService } from '../../services/storage';

export const AdminProductList = () => {
  const [products, setProducts] = useState(StorageService.getProducts());
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este producto? Esta acción no se puede deshacer.')) {
      StorageService.deleteProduct(id);
      setProducts(StorageService.getProducts());
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold uppercase text-gray-900">Inventario</h1>
          <p className="text-gray-500">Gestión total de productos ({products.length})</p>
        </div>
        <Link 
          to="/admin/products/new" 
          className="bg-brand-black text-white px-6 py-3 rounded font-bold uppercase tracking-wider hover:bg-gray-800 flex items-center gap-2"
        >
          <Plus size={18} /> Nuevo Producto
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre, SKU o marca..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-brand-black"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button onClick={() => StorageService.reset()} className="text-xs text-gray-400 hover:text-red-500 underline">
            Resetear Demo Data
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                <th className="p-4">Producto</th>
                <th className="p-4">SKU / Marca</th>
                <th className="p-4 text-right">Precio Venta</th>
                <th className="p-4 text-right">Costo</th>
                <th className="p-4 text-center">Stock Total</th>
                <th className="p-4 text-center">Estado</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => {
                const totalStock = product.sizes.reduce((sum, s) => sum + s.stock, 0);
                return (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={product.images[0]} alt="" className="w-12 h-12 rounded object-cover border border-gray-200" />
                        <span className="font-bold text-sm text-gray-900 max-w-xs truncate" title={product.name}>{product.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-medium">{product.sku}</div>
                      <div className="text-xs text-gray-500">{product.brand}</div>
                    </td>
                    <td className="p-4 text-right font-bold">
                      ${product.price.toLocaleString()}
                    </td>
                    <td className="p-4 text-right text-gray-500 text-sm">
                      {product.costPrice ? `$${product.costPrice.toLocaleString()}` : '-'}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${totalStock < 5 ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                        {totalStock}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                       {product.status === 'draft' ? 
                         <span className="text-gray-400"><EyeOff size={16} className="mx-auto"/></span> : 
                         <span className="text-green-500"><Eye size={16} className="mx-auto"/></span>
                       }
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          to={`/admin/products/${product.id}`}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                          title="Editar"
                        >
                          <Edit size={16} />
                        </Link>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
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
            <div className="p-8 text-center text-gray-500">
              No se encontraron productos.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};