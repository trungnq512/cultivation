import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  signOut as fbSignOut, 
  GoogleAuthProvider,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  getDocFromServer,
  setDoc,
  getDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection test
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore is currently running offline.');
    }
    return false;
  }
}

// Auth helpers
export async function signInWithGoogle(): Promise<User> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error('Google Sign-In failed:', error);
    throw error;
  }
}

export async function signOutUser(): Promise<void> {
  await fbSignOut(auth);
}

// Cloud save and load
export async function saveCultivatorToCloud(userId: string, cultivatorId: string, cultivatorData: any): Promise<void> {
  const path = `cultivators/${cultivatorId}`;
  try {
    await setDoc(doc(db, 'cultivators', cultivatorId), {
      id: cultivatorId,
      userId,
      name: cultivatorData.name || 'Cultivator',
      title: cultivatorData.title || '',
      gender: cultivatorData.gender || 'MALE',
      characterData: JSON.stringify(cultivatorData),
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCultivatorFromCloud(cultivatorId: string): Promise<any | null> {
  const path = `cultivators/${cultivatorId}`;
  try {
    const docSnap = await getDoc(doc(db, 'cultivators', cultivatorId));
    if (docSnap.exists()) {
      const data = docSnap.data();
      if (data.isDeleted === true || !data.characterData || data.characterData.trim() === '') {
        return null;
      }
      return JSON.parse(data.characterData);
    }
    return null;
  } catch (error) {
    console.warn('Failed to load cultivator from cloud:', error);
    return null;
  }
}

export async function deleteCultivatorFromCloud(cultivatorId: string): Promise<void> {
  const path = `cultivators/${cultivatorId}`;
  try {
    // 1. Mark as deleted with tombstone so any cache or snapshot immediately registers as deleted
    await setDoc(doc(db, 'cultivators', cultivatorId), {
      id: cultivatorId,
      isDeleted: true,
      characterData: '',
      updatedAt: new Date().toISOString()
    }, { merge: true }).catch(() => {});

    // 2. Delete the doc from Firestore
    await deleteDoc(doc(db, 'cultivators', cultivatorId));
  } catch (error) {
    console.warn('deleteDoc error (attempting fallback delete):', error);
    try {
      await deleteDoc(doc(db, 'cultivators', cultivatorId));
    } catch (e) {
      console.error('deleteDoc permanent error:', e);
    }
  }
}
