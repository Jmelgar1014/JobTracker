import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import supabase from "../../supaBaseData";

export const AuthProvider = ({ children }) => {
  const [sessiond, setSessiond] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setSessiond(session);
      setLoading(false);
    };

    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSessiond(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const anonymousSignIn = async () => {
    const { error } = await supabase.auth.signInAnonymously();
    if (error) console.log(error);

    if (!error) return true;
  };

  return (
    <AuthContext.Provider
      value={{
        sessiond,
        token: sessiond?.access_token,
        loading,
        user: sessiond?.user,
        anonymousSignIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
