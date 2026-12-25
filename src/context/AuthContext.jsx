import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS } from '../data/initialSeedData';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // If previously logged in, restore; otherwise null so 3D Campus Login Page displays on load
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('skillmatch_auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [needsOnboarding, setNeedsOnboarding] = useState(() => {
    try {
      const onboarded = localStorage.getItem('skillmatch_onboarded');
      return onboarded === 'false';
    } catch {
      return false;
    }
  });

  const [loading, setLoading] = useState(false);
  const isLiveSupabase = isSupabaseConfigured();

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('skillmatch_auth_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('skillmatch_auth_user');
    }
  }, [currentUser]);

  // Quick 1-click Demo Login for examiner evaluation
  const loginAsDemo = (roleKey) => {
    if (DEMO_USERS[roleKey]) {
      const user = DEMO_USERS[roleKey];
      setCurrentUser(user);
      setNeedsOnboarding(false);
      localStorage.setItem('skillmatch_onboarded', 'true');
      return user;
    }
  };

  // OAuth Login handler (Google / Microsoft)
  const loginWithOAuth = (oauthProfile, roleHint = 'student') => {
    const userObj = {
      id: oauthProfile.id || `${oauthProfile.provider}-${Date.now()}`,
      email: oauthProfile.email,
      role: roleHint,
      name: oauthProfile.name || oauthProfile.email?.split('@')[0] || 'User',
      avatar:
        oauthProfile.avatar ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
          oauthProfile.name || oauthProfile.email || 'User'
        )}`,
      authProvider: oauthProfile.provider,
    };
    setCurrentUser(userObj);
    setNeedsOnboarding(false);
    localStorage.setItem('skillmatch_onboarded', 'true');
    return userObj;
  };

  // Switch demo account while logged in
  const switchDemoRole = (roleKey) => {
    return loginAsDemo(roleKey);
  };

  // Standard Login handler
  const login = async (email, password, roleHint = 'student') => {
    setLoading(true);
    try {
      if (isLiveSupabase && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        
        // Fetch profile
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();

        const userObj = {
          id: data.user.id,
          email: data.user.email,
          role: profile?.role || 'student',
          name: profile?.full_name || email.split('@')[0],
          avatar: profile?.avatar_url
        };
        setCurrentUser(userObj);
        setNeedsOnboarding(false);
        return { success: true, user: userObj };
      } else {
        // Mock login
        let userObj = DEMO_USERS[roleHint] || DEMO_USERS.student;
        if (email.toLowerCase().includes('employer') || email.toLowerCase().includes('tcs') || email.toLowerCase().includes('infosys')) {
          userObj = DEMO_USERS.employer;
        } else if (email.toLowerCase().includes('admin') || email.toLowerCase().includes('placement')) {
          userObj = DEMO_USERS.admin;
        } else if (email) {
          userObj = {
            id: `usr-${Date.now()}`,
            email,
            role: roleHint,
            name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
            avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(email)}`
          };
        }
        setCurrentUser(userObj);
        setNeedsOnboarding(false);
        return { success: true, user: userObj };
      }
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Register new account (Triggers details collection onboarding wizard!)
  const register = async (email, password, fullName, role = 'student', companyName = '') => {
    setLoading(true);
    try {
      const newUser = {
        id: `usr-${Date.now()}`,
        email,
        role,
        name: fullName,
        companyName: role === 'employer' ? companyName : undefined,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}`
      };

      setCurrentUser(newUser);
      // Trigger details collection onboarding wizard
      setNeedsOnboarding(true);
      localStorage.setItem('skillmatch_onboarded', 'false');

      if (isLiveSupabase && supabase) {
        await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName, role, company_name: companyName }
          }
        });
      }

      return { success: true, user: newUser };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Complete onboarding
  const completeOnboarding = () => {
    setNeedsOnboarding(false);
    localStorage.setItem('skillmatch_onboarded', 'true');
  };

  // Logout handler
  const logout = async () => {
    if (isLiveSupabase && supabase) {
      try {
        await supabase.auth.signOut();
      } catch {}
    }
    setCurrentUser(null);
    setNeedsOnboarding(false);
    localStorage.removeItem('skillmatch_auth_user');
    localStorage.removeItem('skillmatch_onboarded');
  };

  // Update current user info (such as after editing full name)
  const updateCurrentUser = (updates) => {
    setCurrentUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem('skillmatch_auth_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      role: currentUser?.role || null,
      isAuthenticated: Boolean(currentUser),
      isStudent: currentUser?.role === 'student',
      isEmployer: currentUser?.role === 'employer',
      isAdmin: currentUser?.role === 'admin',
      isLiveSupabase,
      needsOnboarding,
      loading,
      login,
      register,
      logout,
      loginAsDemo,
      loginWithOAuth,
      switchDemoRole,
      completeOnboarding,
      updateCurrentUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
