import Header from "./Header";
import Footer from "./Footer";
import "./Layout.css";

function Layout({ children, count }) {
  return (
    <div className="layout">
      <Header count={count} />
      <main className="layout__main">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
