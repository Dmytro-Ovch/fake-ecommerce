import { Link, NavLink } from 'react-router-dom';

const Navbar = ({ cart }) => {
  const totalItems = Object.values(cart).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-orange-600 tracking-tight">
          Fake E-Commerce
        </Link>

        {/* Navigation links */}
        <nav className="space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? 'text-red-600 font-medium border-b-2 border-red-600 pb-1'
                : 'text-gray-600 hover:text-blue-600 transition'
            }
          >
            Startseite
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive
                ? 'text-red-600 font-medium border-b-2 border-red-600 pb-1'
                : 'text-gray-600 hover:text-blue-600 transition'
            }
          >
            Warenkorb ({totalItems})
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
