import { db } from '../data/data_firestore.js';
import { collection, addDoc, getDoc, getDocs, doc, setDoc, deleteDoc, query, where } from 'firebase/firestore';

const usersCollection = collection(db, 'users');

export async function getAllUsers() {
  try {
    const querySnapshot = await getDocs(usersCollection);  
    
    const users = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return users;

  } catch (error) {
    console.error('Error getting users:', error);
    throw error;
  }   
}

export async function getUsertById(id) {

  try {
    const userDoc = await getDoc(doc(usersCollection, id));

    if (userDoc.exists()) {
      return userDoc.data();
    }else{
      return null;
    }

  } catch (error) {
    console.error('Error getting user:', error);
    throw error;
  }
}

export async function createUser(newUser) {

  try {
      const docRef = await addDoc(usersCollection, newUser);  
      return { id: docRef.id, ...newUser };
    } catch (error) {
      console.error('Error adding user:', error);
      throw error;
    }

}

export async function deleteUser(id) {
  try {
    await deleteDoc(doc(usersCollection, id));
    return { message: 'User deleted successfully' };
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  } 
}

export async function updateUser(updatedUser, userId) {

  try {
    const userRef = doc(usersCollection, userId);
    await setDoc(userRef, updatedUser, { merge: true });
    return { id: userId, ...updatedUser };
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
  
}