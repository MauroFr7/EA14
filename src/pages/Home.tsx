import { IonCard, IonContent, IonHeader, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import { auth,db} from '../firebaseConfig';
import { use, useState, useEffect } from 'react';
import { collection, addDoc, setDoc, doc } from "firebase/firestore";
import { createUserWithEmailAndPassword as registroUsuario } from "firebase/auth";


const Home: React.FC = () => {
  //ESTADOS PARA LOS INPUTS
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [intereses, setIntereses] = useState('');
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [confirmarContraseña, setConfirmarContraseña] = useState('');
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  // FUNCION PARA GUARDAR USUARIO EN FIREBASE
  const guardarUsuario = async () => {
    if (contraseña !== confirmarContraseña) { // validamos que las contraseñas coincidan
      alert('Las contraseñas no coinciden');
      return;
    }else if (!aceptaTerminos) { // validamos que el usuario acepte los terminos y condiciones
      alert('Debes aceptar los términos y condiciones');
      return;
    }
    try {
      const userCredential = await registroUsuario(auth, correo, contraseña); // registramos el usuario en Firebase Authentication
      const user = userCredential.user; // obtenemos el usuario registrado
      
      await setDoc(doc(db, "usuarios", user.uid), { // creamos un nuevo documento en la colección "usuarios" con los datos del formulario
        nombre: nombre,
        apellido: apellido,
        intereses: intereses.split(','), // convertimos el string de intereses a un array separando por comas
        correo: correo,
        fechaCreacion: new Date() // registramos la fecha de creación del usuario
      });
      alert("Usuario registrado con exito"); // mostramos un mensaje de exito con el ID del nuevo documento creado
      //limpiamos los inputs
      setNombre('');
      setApellido('');
      setIntereses('');
      setCorreo('');
      setContraseña('');
      setConfirmarContraseña('');
      setAceptaTerminos(false);
    } catch (e) { // en caso de error, mostramos un mensaje de error en la consola
      console.error("Error al registrar usuario: ", e);
      alert("Error al registrar usuario: " + e);
    }
  };


  return (
    <IonPage>
      <IonContent fullscreen color={'primary'}>
        <IonCard className='m-4 w-96 p-5 bg-white rounded-lg shadow-md flex flex-col items-center'>
          <IonTitle className='text-2xl font-bold mb-4'>Registrarse</IonTitle>
          <input type="text" placeholder="Nombre" className='mb-2 p-2 w-full border' value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <input type="text" placeholder="Apellido" className='mb-2 p-2 w-full border' value={apellido} onChange={(e) => setApellido(e.target.value)} />
          <input type="text" placeholder="Intereses" className='mb-2 p-2 w-full border' value={intereses} onChange={(e) => setIntereses(e.target.value)} />
          <input type="email" placeholder="Correo electrónico" className='mb-2 p-2 w-full border' value={correo} onChange={(e) => setCorreo(e.target.value)} />
          <input type="password" placeholder="Contraseña" className='mb-4 p-2 w-full border' value={contraseña} onChange={(e) => setContraseña(e.target.value)} />
          <input type="password" placeholder="Confirmar contraseña" className='mb-4 p-2 w-full border' value={confirmarContraseña} onChange={(e) => setConfirmarContraseña(e.target.value)} />
          <div className='flex-row'>
            <input type="checkbox" id="terms" className='mr-2' checked={aceptaTerminos} onChange={(e) => setAceptaTerminos(e.target.checked)} />
            <label htmlFor="terms" className='text-sm'>Acepto los <span className='text-blue-500'>términos y condiciones</span></label>
          </div>
          <button className='bg-blue-500 text-white px-4 py-2 rounded m-4 w-full' onClick={guardarUsuario}>
            Registrarse
          </button>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;
