import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./store/store";
import { getUsers } from "./store/UserSlice";

export function ReduxGithubUsers() {
  const dispatch = useDispatch();
  const [username, setUsername] = useState("");

  const users = useSelector((state: RootState) => (state as any).users.users);
  const loading = useSelector(
    (state: RootState) => (state as any).users.loading,
  );
  const error = useSelector((state: RootState) => (state as any).users.error);

  function handleFetchUser() {
    if (username.trim()) {
      dispatch(getUsers(username) as any);
      setUsername("");
    }
  }

  return (
    <div>
      <h2>GitHub Users</h2>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={handleFetchUser} disabled={loading}>
        Cerca
      </button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <ul>
        {users.map((user: any) => {
          return (
            <li key={user.id}>
              {user.name} ({user.login})
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ReduxGithubUsers;
