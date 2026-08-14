import { NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase/admin';

// GET - Get all users
export async function GET() {
  try {
    const db = getAdminDb();
    if (!db) {
      return NextResponse.json(
        { error: 'Firebase Admin not initialized' },
        { status: 500 }
      );
    }
    
    const usersRef = db.collection('users');
    const snapshot = await usersRef.get();
    
    const users = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name,
        lastName: data.lastName,
        email: data.email,
        birthDate: data.birthDate 
          ? (data.birthDate.toDate ? data.birthDate.toDate().toISOString().split('T')[0] : data.birthDate) 
          : null,
        createdAt: data.createdAt?.toISOString(),
        updatedAt: data.updatedAt?.toISOString(),
      };
    });

    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error fetching users' },
      { status: 500 }
    );
  }
}

// POST - Create a new user
export async function POST(request: Request) {
  try {
    const db = getAdminDb();
    if (!db) {
      return NextResponse.json(
        { error: 'Firebase Admin not initialized' },
        { status: 500 }
      );
    }
    
    const body = await request.json();
    const { name, lastName, email, birthDate } = body;

    if (!name || !lastName || !email || !birthDate) {
      return NextResponse.json(
        { error: 'Name, lastName, email and birthDate are required' },
        { status: 400 }
      );
    }

    const usersRef = db.collection('users');
    const docRef = await usersRef.add({
      name,
      lastName,
      email,
      birthDate: new Date(birthDate), // Convert to Date for Firestore
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json(
      { id: docRef.id, message: 'User created successfully' },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Error creating user' },
      { status: 500 }
    );
  }
}
