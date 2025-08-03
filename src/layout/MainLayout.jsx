// import { Outlet, Link, useOutletContext } from 'react-router-dom';
// import Navbar from '../components/Navbar';

// const MainLayout = ({ cart, setCart }) => {
//   return (
//     <div className="p-4">
//       <nav className="navbar bg-base-100 mb-4">
//         <Link className="btn btn-ghost text-xl" to="/">Home</Link>
//         <Link className="btn btn-ghost" to="/cart">Cart ({Object.keys(cart).length})</Link>
//       </nav>
//       <Outlet context={{ cart, setCart }} />
//     </div>
//   );
// };

// export default MainLayout;

import { Outlet, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MainLayout = ({ cart, setCart }) => {
  return (
    <div className="p-4">
      <Navbar cart={cart} />
      <Outlet context={{ cart, setCart }} />
    </div>
  );
};

export default MainLayout;