export default function Signup() {
  return (
    <div>
      <h2 className="text-xl font-bold">Signup</h2>
      <form className="mt-4">
        <input type="text" placeholder="Name" className="w-full p-2 border mb-2" />
        <input type="email" placeholder="Email" className="w-full p-2 border mb-2" />
        <input type="password" placeholder="Password" className="w-full p-2 border mb-2" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Signup</button>
      </form>
    </div>
  );
}
