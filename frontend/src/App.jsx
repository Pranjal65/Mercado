import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/userApp/hello/")
      .then(res => setMessage(res.data.message))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-4 text-center">
      <h1 className="text-2xl font-bold">Django + React Boilerplate</h1>
      <p className="mt-4">{message}</p>
    </div>
  );
}

export default App;
