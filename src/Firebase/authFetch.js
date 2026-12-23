import { getAuth } from "firebase/auth";
import app from "./firebase.config";

// fetch() that proves to the API who is signed in.
const authFetch = async (url, options = {}) => {
  const auth = getAuth(app);
  await auth.authStateReady();
  const token = await auth.currentUser?.getIdToken();
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
};

export default authFetch;
