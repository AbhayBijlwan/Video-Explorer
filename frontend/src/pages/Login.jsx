import React, { useState } from "react";
import styled from "styled-components";
import axios from "axios";
import { useDispatch } from "react-redux";
import { loginFail, loginStart ,loginSuccess } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 96px);
  color: ${({ theme }) => theme.text};
  padding: 32px 16px;
`;

const Wrapper = styled.div`
display:flex;
align-items:center;
flex-direction:column;
background-color:${({ theme }) => theme.bgLighter};
padding:30px;
border:1px solid ${({ theme }) => theme.soft};
gap:12px;
width:min(100%, 420px);
border-radius:8px;
box-shadow:0 18px 45px rgba(0,0,0,0.16);
`;

const Title = styled.h1`
  font-size: 24px;
  margin:0;
`;
const Title2 = styled.h2`
  font-size: 16px;
  font-weight: 300;
  margin:0 0 8px;
  color:${({ theme }) => theme.textSoft};
`;

const Input = styled.input`
  border: 1px solid ${({ theme }) => theme.soft};
  border-radius: 8px;
  padding: 12px;
  background-color: transparent;
  color:${({ theme }) => theme.text};
  width: 100%;

  &:focus {
    border-color:#3ea6ff;
    outline:none;
  }
`;

const Button = styled.button`
  border-radius: 999px;
  border: none;
  padding: 11px 22px;
  font-weight: 700;
  cursor: pointer;
  background-color: #3ea6ff;
  color: #06121c;
  width:100%;

  &:hover {
    background-color:#65b8ff;
  }
`;

const Login = () => {
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
const dispatch=useDispatch()

  const handleLogin = async (e) => {
e.preventDefault()
dispatch(loginStart())
try{
const res = await axios.post(
  `${BASE_URL}/auth/signin`,
  { name, password },
  { withCredentials: true }, // ✅ REQUIRED
);
console.log("log",res.data)
dispatch(loginSuccess(res.data));
navigate("/")
}catch(err){
    console.log("err:",err)
    dispatch(loginFail())
}
  };

  return (
    <>
      <Container>
        <Wrapper>
          <Title>Sign IN</Title>
          <Title2>TO Continue</Title2>
          <Input
            onChange={(e) => setName(e.target.value)}
            placeholder="username"
          ></Input>
          <Input
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
          ></Input>
          <Button onClick={handleLogin}>Sign IN</Button>
          <Title>or</Title>
          <Title2>Sign UP</Title2>
          <Input
            onChange={(e) => setName(e.target.value)}
            placeholder="username"
          ></Input>
          <Input
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
          ></Input>
          <Input
            onChange={(e) => setMail(e.target.value)}
            placeholder="Email"
          ></Input>
          <Button>Sign Up</Button>
        </Wrapper>
      </Container>
    </>
  );
};

export default Login;
