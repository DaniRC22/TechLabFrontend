import { createContext, useContext, useState } from "react";

const USER_FAKE = [
  { 
    id: 1, 
    user: 'admin', 
    password: '1234', 
    rol: 'admin',
    name: 'Admin'
  },
  { 
    id: 2, 
    user: 'dani', 
    password: '1234', 
    rol: 'usuario',
    name: 'Daniel'
  }
];

const AuthContext = createContext();

export const AuthProvider = ({ children}) => {
    const [user, setUser] = useState(null);

    const login = (username, password) => {
        const userLogin = USER_FAKE.find(
            u => u.user === username && u.password === password
        );
        if(userLogin){
            const token = `fake-jwt-token.${userLogin.id}`;
            localStorage.setItem('authToken', token);
            setUser(userLogin);
            return true;
        }
        return false;
    }

    const logout = () => {
        localStorage.removeItem('authToken');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, Logout: logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuthContext = ()=> useContext(AuthContext);