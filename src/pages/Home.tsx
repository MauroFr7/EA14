import { IonCard, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import {db} from '../firebaseConfig';
import { use, useState, useEffect } from 'react';
import { collection, addDoc } from "firebase/firestore";
const Home: React.FC = () => {
  //ESTADOS PARA LOS INPUTS
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [intereses, setIntereses] = useState('');
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [confirmarContraseña, setConfirmarContraseña] = useState('');
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  
  const guardarUsuario = async () => {
    if (contraseña !== confirmarContraseña) {
      alert('Las contraseñas no coinciden');
      return;
    }
    try {
      const docRef = await addDoc(collection(db, "usuarios"), {
        nombre: nombre,
        apellido: apellido,
        intereses: intereses.split(','), // convertimos el string de intereses a un array
        correo: correo,
        contraseña: contraseña,
        fechaCreacion: new Date() // registramos la fecha de creación del usuario
      });
      alert("Usuario registrado con ");
      //limpiamos los inputs
      setNombre('');
      setApellido('');
      setIntereses('');
      setCorreo('');
      setContraseña('');
      setConfirmarContraseña('');
      setAceptaTerminos(false);
    } catch (e) {
      console.error("Error al registrar usuario: ", e);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen color={'primary'}>
        <IonCard className='m-4 w-96 p-5 bg-white rounded-lg shadow-md flex flex-col items-center'>
          <IonTitle className='text-2xl font-bold mb-4'>Registrarse</IonTitle>
          <input type="text" placeholder="Nombre" className='mb-2 p-2 w-full border' />
          <input type="text" placeholder="Apellido" className='mb-2 p-2 w-full border' />
          <input type="text" placeholder="Intereses" className='mb-2 p-2 w-full border' />
          <input type="email" placeholder="Correo electrónico" className='mb-2 p-2 w-full border' />
          <input type="password" placeholder="Contraseña" className='mb-4 p-2 w-full border' />
          <button className=''>Ver contraseña</button>
          <input type="password" placeholder="Confirmar contraseña" className='mb-4 p-2 w-full border' />
          <div className='flex-row'>
            <input type="checkbox" id="terms" className='mr-2' />
            <label htmlFor="terms" className='text-sm'>Acepto los <span className='text-blue-500'>términos y condiciones</span></label>
          </div>
          <button className='bg-blue-500 text-white px-4 py-2 rounded m-4 w-full'>Registrarse</button>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;
