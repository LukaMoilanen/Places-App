import { createContext } from "react";
import type { User } from "../../types";

type AuthContextType = {
    user: User | null;
    login: (name: string, password: string) => Promise<void>;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export default AuthContext;