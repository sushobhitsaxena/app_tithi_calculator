function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          🕉 Tithi Birthday Finder
        </h1>

        <p className="hidden md:block text-lg">
          Know Your Hindu Birth Tithi
        </p>
      </div>
    </nav>
  );
}

export default Navbar;