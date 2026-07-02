import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header'; // Import the new Header
import Footer from '../components/Footer';

const MainLayout = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      {/* The Header is now the very top of your app */}
      <Header />

      <main className="flex-grow pt-[90px]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;