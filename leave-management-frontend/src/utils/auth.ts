import { jwtDecode } from "jwt-decode";

export const getUserRole = (): string | null => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const decoded: any = jwtDecode(token);
    return decoded.role;
};

export const logout = () => {
    localStorage.removeItem("token");
};
