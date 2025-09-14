import { useState } from "react";

export default function CommunityForum() {
  const [posts, setPosts] = useState([{ id: 1, text: "How to treat blight?", replies: [] }]);
  const [newPost, setNewPost] = useState("");

  const addPost = () => {
    setPosts([...posts, { id: posts.length + 1, text: newPost, replies: [] }]);
    setNewPost("");
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Community Forum</h2>
      <textarea
        value={newPost}
        onChange={(e) => setNewPost(e.target.value)}
        placeholder="Ask a question..."
        className="w-full p-2 border rounded-lg mt-2"
      />
      <button
        onClick={addPost}
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Post
      </button>

      <ul className="mt-4">
        {posts.map((p) => (
          <li key={p.id} className="p-2 border-b">
            {p.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
