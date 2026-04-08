import "./App.css";
import { useMutation } from "convex/react";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { useState } from "react";

function App() {
  const tasks = useQuery(api.getuser.get);
  const addUser = useMutation(api.adduser.addUser);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleClick = async () => {
    await addUser({ username: username, password: password });
  }
  return (
    <div className="App">
      {tasks?.map(({ _id, username }) => <div key={_id}>{username}</div>)}
      <button onClick={handleClick}>Add User</button>
      <div>
        <div>
          Make an Account
        </div>
        <div>
          Username <input value={username} onChange={(event) => setUsername(event.target.value)}></input>
        </div>
        <div>
          Password <input value={password} onChange={(event) => setPassword(event.target.value)}></input>
        </div>
      </div>
    </div>
  );
}

export default App;