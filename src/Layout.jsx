import { Outlet, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Layout = () => {
  return (
    <div className="app font-inter min-h-screen flex flex-col w-full overflow-x-hidden">
      <nav className="navbar w-full">
       <Navbar />
      </nav>
      
      <main className="content bg-mainbg flex-grow flex justify-center w-full overflow-x-hidden">
        <Outlet /> 
      </main>

       <footer className="footer w-full">
       <Footer />
      </footer>
      
    </div>
  );
};

export default Layout;