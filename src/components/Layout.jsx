import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <div className="pt-20 min-h-screen">
        {children}
      </div>
      <Footer />
    </>
  );
}

export default Layout;
