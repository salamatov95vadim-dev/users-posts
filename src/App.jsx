import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <div className="app">
      <h1>Посты пользователей</h1>

      {posts.map((post) => {
        const user = users.filter(
          (user) => user.id === post.userId
        )[0];

        return (
          <div className="card" key={post.id}>
            <div className="card-header">
              {user ? user.name : "Загрузка"}
            </div>

            <div className="card-body">
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default App;
