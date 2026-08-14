import Navbar from "./layouts/navbar";

// src/layouts/MainLayout.jsx
const MainLayout = ({ children }) => {
  return (
    <div className="p-4">
      {/* navbar */}
      <Navbar />
      
      <main>{children}</main>
      <footer>Mi Footer</footer>
    </div>
  );
};

export default MainLayout;