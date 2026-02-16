import { Container, Navbar, NavbarBrand } from "reactstrap";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Navbar color="dark" dark>
        <NavbarBrand href="/">Blog Management</NavbarBrand>
      </Navbar>

      <Container className="mt-4">
        <Outlet />
      </Container>
    </>
  );
}

export default Layout;
