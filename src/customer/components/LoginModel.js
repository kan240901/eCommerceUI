import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../../store/userSlice";
import {useSelector} from "react-redux"
import { login, signup } from "../services/authService";
import { Experimental_CssVarsProvider } from "@mui/material/styles";
const LoginModal = ({ open, onClose, tab }) => {
    const dispatch = useDispatch();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [error, setError] = useState("");

    const handleClose = async () =>{
        onClose();
        setError("");
    }

    const isEmailValid = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    
    if (!open) return null;

    const handleSignUp=async()=>{
        const missingFields = !firstName || !lastName || !email || !password;
        //const isPasswordStrong = (value) => /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}/.test(value);

        if (missingFields) {
            setError("Please fill in all required fields.");
            return;
        }

        if (!isEmailValid(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // if (!isPasswordStrong(password)) {
        //     setError(
        //         "Password must be at least 8 characters and include uppercase, lowercase, number, and symbol."
        //     );
        //     return;
        // }

        const response = await signup({
                firstName,
                lastName,
                email,
                password,
            });
        const data = await response.json();

        if (data.error) {
            setError(data.error);
        } else {
            // support APIs that return either the user directly or nested under `user`
            const userObj = data.user || data;
            dispatch(setUser(userObj));
            onClose(true);
            setError("");
        }
    }

    const handleSignIn=async()=>{
        const missingFields = !email || !password;

        if (missingFields) {
            setError("Please fill in all required fields.");
            return;
        }

        if (!isEmailValid(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        const response = await login({
                email,
                password,
            });

        const data = await response;
        if (data.error) {
            setError(data.error);
        } else {
            // support APIs that return either the user directly or nested under `user`
            const userObj = data.user || data;
            dispatch(setUser(userObj));
            onClose(true);
            setError("");
        }
    }

    const handleAuth = async () => {
        if(tab=="Create Account"){
            handleSignUp();
        }
        else{
            handleSignIn();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg p-6 w-96">
                <h2 className="text-2xl font-bold mb-4">
                    {tab}
                </h2>
                {tab!="Sign In" && 
                <><input
                    type="firstName"
                    placeholder="First Name"
                    className="border w-full p-2 mb-3 rounded"
                    onChange={(e) => setFirstName(e.target.value)}
                />
                <input
                    type="lastName"
                    placeholder="Last Name"
                    className="border w-full p-2 mb-3 rounded"
                    onChange={(e) => setLastName(e.target.value)}
                /></>}
                <input
                    type="email"
                    placeholder="Email"
                    className="border w-full p-2 mb-3 rounded"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="border w-full p-2 mb-3 rounded"
                    onChange={(e) => setPassword(e.target.value)}
                />
                {error && (
                    <p className="text-red-600 text-sm mb-3">{error}</p>
                )}
                <button onClick={handleAuth} className="bg-indigo-600 text-white w-full py-2 rounded">
                    {tab}
                </button>
                <button
                    onClick={handleClose}
                    className="mt-3 text-gray-600"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default LoginModal;