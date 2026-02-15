import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const Home = () => {
  const { state } = useLocation();
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (state) {
      setMsg(state);

      const timer = setTimeout(() => {
        setMsg("");
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <div className="p-6">
      {msg && (
        <div className="mb-4 p-3 bg-blue-100 text-blue-800 rounded border border-blue-200 text-sm shadow-md transition-opacity duration-500">
          {msg}
        </div>
      )}
      <h3 className="text-lg font-semibold">Welcome to our Website</h3>
    </div>
  );
};

export default Home;
