import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { User } from '@/types/user';

const COLLECTION_NAME = 'users';

export const userService = {
  // Create a new user
  async createUser(userData: Omit<User, 'id'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...userData,
        birthDate: userData.birthDate ? Timestamp.fromDate(new Date(userData.birthDate)) : null,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  // Get all users
  async getAllUsers(): Promise<User[]> {
    try {
      const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
      return querySnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name,
          lastName: data.lastName,
          email: data.email,
          birthDate: data.birthDate 
            ? (typeof data.birthDate.toDate === 'function' 
                ? data.birthDate.toDate().toISOString().split('T')[0] 
                : data.birthDate) 
            : '',
          createdAt: data.createdAt?.toDate(),
          updatedAt: data.updatedAt?.toDate(),
        };
      });
    } catch (error) {
      console.error('Error getting users:', error);
      throw error;
    }
  },

  // Get a single user by ID
  async getUserById(id: string): Promise<User | null> {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          name: data.name,
          lastName: data.lastName,
          email: data.email,
          birthDate: data.birthDate 
            ? (typeof data.birthDate.toDate === 'function' 
                ? data.birthDate.toDate().toISOString().split('T')[0] 
                : data.birthDate) 
            : '',
          createdAt: data.createdAt?.toDate(),
          updatedAt: data.updatedAt?.toDate(),
        };
      }
      return null;
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  },

  // Update a user
  async updateUser(id: string, userData: Partial<User>): Promise<void> {
    try {
      const updateData: any = {
        ...userData,
        updatedAt: Timestamp.now(),
      };
      
      if (userData.birthDate !== undefined) {
        updateData.birthDate = userData.birthDate ? Timestamp.fromDate(new Date(userData.birthDate)) : null;
      }
      
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, updateData);
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  // Delete a user
  async deleteUser(id: string): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  },
};
