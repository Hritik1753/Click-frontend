
import "./App.css";
import Upload from "./Upload";
import Gallery from "./Gallery";
import { useState, useEffect } from "react";
import { 
  auth, 
} from "./firebase"; // make sure firebase.js exports auth
import { 
  onAuthStateChanged, 
  signOut, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from "firebase/auth";

const ADMIN_EMAILS = ["hritik1513@gmail.com"];

function App() {
  const [refreshGallery, setRefreshGallery] = useState(false);
  const [user, setUser] = useState(null); // store logged-in user
  const [authMode, setAuthMode] = useState("login"); // toggle between login/signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const isAdmin = user && ADMIN_EMAILS.includes(user.email);

  // Login function
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(error.message);
    }
  };

  // Signup function
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(error.message);
    }
  };

  // Logout function
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>hrp Image Website</h1>
        <p>Catch the Moment, Which you want</p>
      </header>

      <main className="app-content">
        {user ? (
          <>
            <div className="user-bar">
              <span>Welcome, {user.email}</span>
           <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
            {isAdmin && (
              <Upload onUploadSuccess={() => setRefreshGallery(!refreshGallery)} />
            )}
            <Gallery refresh={refreshGallery} isAdmin={isAdmin} />
          </>
        ) : (
          <div className="auth-form">
            <h2>{authMode === "login" ? "Login" : "Sign Up"}</h2>
            <form onSubmit={authMode === "login" ? handleLogin : handleSignup}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit">
                {authMode === "login" ? "Login" : "Sign Up"}
              </button>
            </form>
            <p style={{ marginTop: "10px" }}>
              {authMode === "login" ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}
                style={{ marginLeft: "5px", padding: "3px 8px" }}
              >
                {authMode === "login" ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        © {new Date().getFullYear()} My Image Website
      </footer>
    </div>
  );
}

export default App;



// import "./App.css";
// import Upload from "./Upload";
// import Gallery from "./Gallery";
// import { useState } from "react";

// function App() {

//   const [refreshGallery, setRefreshGallery] = useState(false);
//   return (
//     <div className="app">
//       <header className="app-header">
//         <h1>My Image Website</h1>
//         <p>Upload and manage your images easily</p>
//       </header>

//       <main className="app-content">
//        <Upload onUploadSuccess={() => setRefreshGallery(!refreshGallery)} />
//         <Gallery />
//       </main>

//       <footer className="app-footer">
//         © {new Date().getFullYear()} My Image Website
//       </footer>
//     </div>
//   );
// }

// export default App;
