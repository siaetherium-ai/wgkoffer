
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Profile } from '../types';
import { StorageService } from '../services/storage';

interface AuthContextType {
  user: Profile | null; // Customer
  adminUser: Profile | null; // Admin
  login: (email: string, pass: string) => boolean;
  adminLogin: (email: string, pass: string, secretKey?: string) => boolean;
  socialLogin: (provider: string) => void;
  register: (data: any) => void;
  logout: () => void;
  adminLogout: () => void;
  isAuthenticated: boolean;
  isAdminAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [adminUser, setAdminUser] = useState<Profile | null>(null);

  useEffect(() => {
    // Check local storage for customer session
    const customerSession = localStorage.getItem('wgk_customer_session');
    if (customerSession) {
      setUser(JSON.parse(customerSession));
    }

    // Check local storage for admin session
    const adminSession = localStorage.getItem('wgk_admin_session');
    if (adminSession) {
      setAdminUser(JSON.parse(adminSession));
    }
  }, []);

  // --- CUSTOMER ACTIONS ---

  const login = (email: string, pass: string) => {
    // Check against dynamically registered users in storage
    const allUsers = StorageService.getUsers();
    const foundUser = allUsers.find(u => u.email === email);
    
    if (foundUser) {
        // Password check simulation (accept any password for demo if user exists)
        if(pass.length > 5) {
            setUser(foundUser);
            localStorage.setItem('wgk_customer_session', JSON.stringify(foundUser));
            return true;
        }
    } else {
        // Demo Fallback if storage is reset
        if (email === 'user@demo.com' || email === 'admin@wegotkicks.com') {
             // Re-initialize might be needed in real app, but for now we rely on seed
             // This branch shouldn't happen if Seed runs
             return false;
        }
    }

    return false;
  };

  const socialLogin = (provider: string) => {
    // Simulate social login by creating/fetching a user
    const mockUser: Profile = {
        id: `u_${provider.toLowerCase()}`,
        email: `user@${provider.toLowerCase()}.com`,
        username: `user_${provider}`,
        full_name: `User ${provider}`,
        role: 'user',
        verified: false,
        verification_level: 'none',
        reputation_score: 0,
        points: 0,
        tier: 'Member',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        avatar_url: `https://ui-avatars.com/api/?name=${provider}&background=random`,
        collection_count: 0,
        follower_count: 0,
        preferences: {
            shoe_size_us: '',
            brands_followed: [],
            marketing_opt_in: false
        }
    };
    
    setUser(mockUser);
    localStorage.setItem('wgk_customer_session', JSON.stringify(mockUser));
  };

  const register = (data: any) => {
     // Create robust user object
     const newUser: Profile = {
         id: `u_${Date.now()}`,
         email: data.email,
         full_name: data.name,
         phone: data.phone,
         birth_date: data.dob,
         role: 'user',
         username: data.name.toLowerCase().replace(/\s/g, '_') + Math.floor(Math.random()*100),
         tier: 'Member',
         points: 100, // Welcome points
         avatar_url: `https://ui-avatars.com/api/?name=${data.name}&background=D4AF37&color=fff`,
         verified: false,
         verification_level: 'none',
         reputation_score: 0,
         collection_count: 0,
         follower_count: 0,
         preferences: {
             shoe_size_us: '',
             brands_followed: [],
             marketing_opt_in: data.newsletter || false
         },
         created_at: new Date().toISOString(),
         updated_at: new Date().toISOString()
     };
     
     // Save to "DB"
     StorageService.createUser(newUser);

     // Set Session
     setUser(newUser);
     localStorage.setItem('wgk_customer_session', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('wgk_customer_session');
  };

  // --- ADMIN ACTIONS ---

  const adminLogin = (email: string, pass: string, secretKey?: string) => {
    const allUsers = StorageService.getUsers();
    const foundAdmin = allUsers.find(u => u.email === email && (u.role === 'admin' || u.role === 'super_admin'));

    if (foundAdmin && pass === 'WGK2024PR!') {
      setAdminUser(foundAdmin);
      localStorage.setItem('wgk_admin_session', JSON.stringify(foundAdmin));
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('wgk_admin_session');
  };

  return (
    <AuthContext.Provider value={{ 
        user,
        adminUser,
        login, 
        adminLogin,
        socialLogin,
        register,
        logout, 
        adminLogout,
        isAuthenticated: !!user,
        isAdminAuthenticated: !!adminUser && (adminUser.role === 'admin' || adminUser.role === 'super_admin')
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
