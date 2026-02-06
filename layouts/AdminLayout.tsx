
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  PlusCircle,
  Bell,
  MessageSquare,
  ShieldAlert,
  HeadphonesIcon,
  Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { adminLogout, adminUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  const navGroups = [
    {
      title: 'OPERACIONES',
      items: [
        { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={18} /> },
        { name: 'Inventario', path: '/admin/inventory', icon: <Package size={18} /> },
        { name: 'Pedidos', path: '/admin/orders', icon: <ShoppingBag size={18} />, badge: 3 },
      ]
    },
    {
      title: 'INTELIGENCIA',
      items: [
        { name: 'Analíticas', path: '/admin/analytics', icon: <BarChart3 size={18} /> },
        { name: 'Clientes', path: '/admin/users', icon: <Users size={18} /> },
      ]
    },
    {
      title: 'SOPORTE',
      items: [
         { name: 'Tickets', path: '/admin/tickets', icon: <HeadphonesIcon size={18} />, badge: 'New' },
         { name: 'Comunidad', path: '/admin/community', icon: <MessageSquare size={18} /> },
      ]
    },
    {
      title: 'SISTEMA',
      items: [
         { name: 'Seguridad', path: '/admin/security', icon: <ShieldAlert size={18} /> },
         { name: 'Configuración', path: '/admin/settings', icon: <Settings size={18} /> },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-gray flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-navy text-white flex flex-col fixed h-full z-30 shadow-2xl">
        {/* Brand */}
        <div className="p-8 border-b border-white/10">
          <Link to="/" className="group block">
             <span className="font-serif font-bold text-2xl tracking-tighter text-white">
                SNEAKER<span className="text-brand-orange">HUB</span>
              </span>
              <span className="text-[10px] text-gray-400 tracking-[0.3em] uppercase block mt-1">Pro Admin v2.0</span>
          </Link>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 hide-scrollbar">
          <div className="px-2">
            <Link 
              to="/admin/products/new" 
              className="w-full bg-brand-orange hover:bg-orange-600 text-white py-3 px-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-500/20"
            >
              <PlusCircle size={16} /> Crear Producto
            </Link>
          </div>

          {navGroups.map((group, idx) => (
            <div key={idx}>
              <h3 className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">{group.title}</h3>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all text-sm font-medium ${
                        isActive 
                          ? 'bg-white/10 text-white border-l-2 border-brand-orange' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-2 border-transparent'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        {item.icon}
                        <span>{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${typeof item.badge === 'number' ? 'bg-brand-orange text-white' : 'bg-green-500 text-white'}`}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          <div className="flex items-center mb-4 px-2">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-orange to-red-600 flex items-center justify-center text-white font-bold mr-3 border-2 border-brand-navy shadow-lg">
                {adminUser?.full_name.charAt(0)}
              </div>
              <div className="absolute bottom-0 right-3 w-3 h-3 bg-green-500 rounded-full border-2 border-brand-navy"></div>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate text-white">{adminUser?.full_name}</p>
              <p className="text-xs text-gray-400 truncate">Super Admin</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center space-x-2 text-gray-400 hover:text-white text-xs w-full py-2 hover:bg-white/5 rounded transition-colors"
          >
            <LogOut size={14} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 z-20">
            <div className="flex items-center text-gray-400 bg-gray-50 px-4 py-2 rounded-full w-96">
                <Search size={16} />
                <input type="text" placeholder="Buscar pedidos, clientes o tickets..." className="bg-transparent border-none focus:outline-none text-sm ml-2 w-full text-brand-black" />
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 text-gray-400 hover:text-brand-orange transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
            </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
    