import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

function Signup() {

  const { signup } = useContext(AuthContext);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSignup = () => {

    signup(email, password, "admin");

    alert("Signup successful");

    navigate("/login");
  };


  return (

    <div className="container mt-5 d-flex justify-content-center">

      <Card style={{ width: "400px" }}>

        <CardContent>

          <h3 className="mb-3">Signup</h3>

          <TextField
            fullWidth
            label="Email"
            className="mb-3"
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            className="mb-3"
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            variant="contained"
            fullWidth
            onClick={handleSignup}
          >
            Signup
          </Button>

        </CardContent>

      </Card>

    </div>

  );
}

export default Signup;
