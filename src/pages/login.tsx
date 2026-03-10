import React, { useState } from "react";
import { signInWithEmailAndPassword as loginUsuario } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { IonContent, IonPage, IonText } from "@ionic/react";
import './Home.tsx'
import { useHistory } from "react-router-dom";

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const history = useHistory();
    
    const handleLogin = async () => {
        try {
            await loginUsuario(auth, email, password);
            alert("Bienvenido de nuevo");
        } catch (error : any) {
            if (error.code === "auth/user-notfound" || error.code === "auth/wrong-password") {
                alert("Correo o contraseña incorrectos");
            } else {
                console.error("Error al iniciar sesión: ", error);
            }
        }
    };

    return (<IonPage>
        <IonContent>
            <div className="flex flex-col items-center justify-center h-screen bg-blue-600">
                <div className="bg-white p-8 rounded-lg shadow-md w-96">
                    <h2 className="text-2xl font-bold mb-6 text-center">Iniciar Sesión</h2>
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        className="mb-4 p-2 w-full border"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        className="mb-4 p-2 w-full border"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                        className="bg-blue-500 w-full p-2 text-white font-bold rounded mb-4"
                        onClick={() => {handleLogin();
                        
                        }}
                    >
                        Iniciar Sesión
                    </button>
                    <IonText>¿Todavia no tienes cuenta?</IonText>
                    <a href="/home" className="text-blue-500 font-bold">  Registrate</a>
                </div>
            </div>
        </IonContent>
    </IonPage>);
};

export default Login;