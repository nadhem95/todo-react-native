import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyBj5zcdbxm0kKl33ugMWed2iTrvHebm42Q",
    authDomain: "reacttodo-ecfd2.firebaseapp.com",
    projectId: "reacttodo-ecfd2",
    storageBucket: "reacttodo-ecfd2.firebasestorage.app",
    messagingSenderId: "87379219053",
    appId: "1:87379219053:web:b944c5f582d663ec6d6564"
};

// Initialisation Firebase (une seule fois)
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
} else {
    firebase.app(); // Utilisation de l'application déjà initialisée
}

export { firebase };
