import { db } from '../data/data_firestore.js';
import { collection, addDoc, getDoc, getDocs, doc, setDoc, deleteDoc, query, where } from 'firebase/firestore';

const productsCollection = collection(db, 'products');


export async function getAllProducts() {
  try {
    const querySnapshot = await getDocs(productsCollection);  
    
    const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return products;

  } catch (error) {
    console.error('Error getting products:', error);
    throw error;
  }   
}

export async function getProductById(id) {

  try {
    const productDoc = await getDoc(doc(productsCollection, id));

    if (productDoc.exists()) {
      return productDoc.data();
    }else{
      return null;
    }

  } catch (error) {
    console.error('Error getting product:', error);
    throw error;
  }
}

export async function getProductsByCategory(category) {
  try {
    const q = query(productsCollection, where('category', '==', category));
    const querySnapshot = await getDocs(q);
    const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return products;
  } catch (error) {
    console.error('Error getting products by category:', error);
    throw error;
  }
}

export async function getProductsGreaterThanPrice(price) {
  try {
    const q = query(productsCollection, where('price', '>', price));  
    const querySnapshot = await getDocs(q);
    const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return products;
  } catch (error) {
    console.error('Error getting products greater than price:', error);
    throw error;
  }
}

export async function getProductsLessThanPrice(price) {
  try {
    const q = query(productsCollection, where('price', '<', price));  
    const querySnapshot = await getDocs(q);
    const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return products;
  } catch (error) {
    console.error('Error getting products less than price:', error);
    throw error;
  }
}

export async function insertProduct(newProduct) {
  try {
    const docRef = await addDoc(productsCollection, newProduct);  
    return { id: docRef.id, ...newProduct };
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;
  }
}

export async function deleteProduct(id) {
  try {
    await deleteDoc(doc(productsCollection, id));
    return { message: 'Product deleted successfully' };
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  } 
}

export async function updateProduct(updatedProduct, productId) {

  try {
    const productRef = doc(productsCollection, productId);
    await setDoc(productRef, updatedProduct, { merge: true });
    return { id: productId, ...updatedProduct };
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
  
}