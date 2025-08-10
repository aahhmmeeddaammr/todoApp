import { Button, Navbar as Nav, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { useContext, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContextProvider";

export default function Navbar() {
  const { token, setToken } = useContext(AuthContext);
  const Navigate = useNavigate();
  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);
  return (
    <Nav className="shadow-md shadow-gray-300">
      <NavbarBrand as={Link} to={"/"}>
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">TODO</span>
      </NavbarBrand>
      <div className="flex md:order-2 gap-2">
        {!token ? (
          <>
            <Button as={Link} to="/login">
              Login
            </Button>
            <Button as={Link} to="/register">
              Register
            </Button>
          </>
        ) : (
          <Button
            onClick={() => {
              localStorage.clear();
              setToken(null);
              Navigate("/login");
            }}
          >
            Logout
          </Button>
        )}
        <NavbarToggle />
      </div>
      <NavbarCollapse className="NAV_">
        <NavbarLink as={NavLink} to="/">
          Home
        </NavbarLink>
        <NavbarLink as={NavLink} to="/tasks">
          Tasks
        </NavbarLink>
      </NavbarCollapse>
    </Nav>
  );
}
