import Nav from "./navbar";
import Footer from "./footer";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <Nav />
      <Outlet /> {/* This is where the child routes render */}
      <Footer />
    </>
  );
}

export default MainLayout;