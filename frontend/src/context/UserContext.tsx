import React, { createContext, useContext, useState, useEffect } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '../supabaseClient';

interface UserContextType {
    session: Session | null;
    user: User | null;
    name: string;
    setName: (name: string) => void;
    userId: string;
    signOut: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [name, setName] = useState('');
    const [userId, setUserId] = useState('');

    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            setUserId(session?.user?.id ?? '');
            if (session?.user?.user_metadata?.full_name) {
                setName(session.user.user_metadata.full_name);
            }
        });

        // Listen for auth changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            setUserId(session?.user?.id ?? '');
            if (session?.user?.user_metadata?.full_name) {
                setName(session.user.user_metadata.full_name);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const signOut = async () => {
        await supabase.auth.signOut();
        setSession(null);
        setUser(null);
        setUserId('');
        setName('');
    };

    return (
        <UserContext.Provider value={{ session, user, name, setName, userId, signOut }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
