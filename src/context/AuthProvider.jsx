import { useState, useEffect } from 'react';
import {
    onAuthStateChanged,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { AuthContext } from './AuthContext';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const signup = (email, password) => createUserWithEmailAndPassword(auth, email, password);

    const login = (email, password) => signInWithEmailAndPassword(auth, email, password);

    const logout = () => signOut(auth);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                setUser(null);
                setLoading(false);
                return;
            }

            let rol = 'user';
            try {
                const userDocSnap = await getDoc(doc(db, 'usuarios', currentUser.uid));
                if (userDocSnap.exists() && userDocSnap.data().rol === 'admin') {
                    rol = 'admin';
                }
            } catch (error) {
                console.error('Error al obtener el rol del usuario:', error);
            }

            setUser({ uid: currentUser.uid, email: currentUser.email, rol });
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const value = { user, loading, signup, login, logout };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
