import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import useWeather from "../hooks/useWeather";
import useAuth from "../hooks/useAuth";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";

const Home = () => {
  const [city, setCity] = useState("");
  const { weather, loading, error } = useWeather(city);
  const { user, loading: authLoading, login, signup, logout, loginWithGoogle } = useAuth();
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    if (user) {
      const q = query(
        collection(db, "searches"),
        where("userId", "==", user.uid),
        orderBy("timestamp", "desc"),
        limit(5)
      );
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const searches = [];
        querySnapshot.forEach((doc) => {
          searches.push(doc.data().city);
        });
        setRecentSearches(searches);
        if (searches.length > 0 && !city) {
          setCity(searches[0]);
        }
      });
      return unsubscribe;
    }
  }, [user, city]);

  const handleSearch = async (searchCity) => {
    setCity(searchCity);
    if (user) {
      try {
        await addDoc(collection(db, "searches"), {
          userId: user.uid,
          city: searchCity,
          timestamp: new Date(),
        });
      } catch (e) {
        console.error("Error adding document: ", e);
      }
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (authLoading) {
    return <p className="text-center">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-500">
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">React Weather App</h1>
          <div className="flex items-center">
            <button
              onClick={toggleDarkMode}
              className="px-4 py-2 text-white bg-gray-800 dark:bg-gray-200 dark:text-gray-900 rounded-md mr-4"
            >
              {darkMode ? "Light" : "Dark"} Mode
            </button>
            {user && (
              <button
                onClick={logout}
                className="px-4 py-2 text-white bg-red-500 rounded-md"
              >
                Logout
              </button>
            )}
          </div>
        </div>

        {!user ? (
          <div className="max-w-md mx-auto">
            <form onSubmit={handleAuth} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">{isLogin ? "Login" : "Sign Up"}</h2>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full px-4 py-2 mb-4 text-gray-900 bg-gray-200 dark:bg-gray-700 dark:text-gray-100 border border-gray-300 dark:border-gray-600 rounded-md"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-2 mb-4 text-gray-900 bg-gray-200 dark:bg-gray-700 dark:text-gray-100 border border-gray-300 dark:border-gray-600 rounded-md"
              />
              <button
                type="submit"
                className="w-full px-4 py-2 text-white bg-blue-500 rounded-md mb-4"
              >
                {isLogin ? "Login" : "Sign Up"}
              </button>
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="w-full text-center text-sm text-gray-600 dark:text-gray-400"
              >
                {isLogin ? "Need an account? Sign Up" : "Have an account? Login"}
              </button>
              <button
                type="button"
                onClick={loginWithGoogle}
                className="w-full px-4 py-2 mt-4 text-white bg-green-500 rounded-md"
              >
                Login with Google
              </button>
            </form>
          </div>
        ) : (
          <>
            <SearchBar onSearch={handleSearch} />
            {recentSearches.length > 0 && (
              <div className="flex justify-center mb-4">
                <p className="mr-2">Recent searches:</p>
                {recentSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => setCity(search)}
                    className="px-2 py-1 mr-2 text-sm text-white bg-gray-500 rounded-md"
                  >
                    {search}
                  </button>
                ))}
              </div>
            )}
            {loading && <p className="text-center">Loading...</p>}
            {error && <p className="text-center text-red-500">{error}</p>}
            {weather && <WeatherCard weather={weather} />}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;