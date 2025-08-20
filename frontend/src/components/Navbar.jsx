// Navbar.jsx
const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold">Quiz App</h1>

        {/* Links */}
        <ul className="flex space-x-6">
          <li>
            <a href="/" className="hover:text-gray-200">Home</a>
          </li>
          <li>
            <a href="/quiz" className="hover:text-gray-200">Quiz</a>
          </li>
          <li>
            <a href="/about" className="hover:text-gray-200">About</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
