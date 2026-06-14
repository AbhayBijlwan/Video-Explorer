import React from "react";
import styled from "styled-components";
import HomeIcon from "@mui/icons-material/Home";
import ExploreIcon from "@mui/icons-material/Explore";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import HistoryIcon from "@mui/icons-material/History";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import MovieIcon from "@mui/icons-material/Movie";
import ArticleIcon from "@mui/icons-material/Article";
import LiveTvIcon from "@mui/icons-material/LiveTv";
import SettingsIcon from "@mui/icons-material/Settings";
import FlagIcon from "@mui/icons-material/Flag";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import LightModeIcon from "@mui/icons-material/LightMode";
import PersonIcon from '@mui/icons-material/Person';
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import VideoCallOutlinedIcon from "@mui/icons-material/VideoCallOutlined";
import { logout } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";


const Container = styled.div`
  flex:1;
  top: 46px;   /* 👈 important */
color:${({theme})=>theme.text};
background-color:${({theme})=>theme.bgLighter};
font-size:14px;
position:sticky;
top:0;
min-width:220px;
max-width:248px;
height:100vh;
border-right:1px solid ${({theme})=>theme.soft};
overflow-y:auto;

@media (max-width: 760px) {
  min-width:74px;
  max-width:74px;
}
`;

const Wrapper = styled.div`
padding:14px 10px 18px;
`;

const Logo = styled.div`
display:flex;
align-items:center;
gap:8px;
padding:0 10px 18px;
font-size:18px;
font-weight:800;
letter-spacing:0;
`;

const Img=styled.img`
height:25px;
`;

const Item=styled.div`
display:flex;
align-items:center;
gap:10px;
cursor:pointer;
padding:10px 12px;
border-radius:8px;
transition:background-color 160ms ease,color 160ms ease;

&:hover {
  background-color:${({theme})=>theme.soft};
}

@media (max-width: 760px) {
  justify-content:center;
  padding:12px;
  font-size:0;
}
`
const HR = styled.div`
margin:12px 0px;
border:0.5px solid ${({theme})=>theme.soft};
`

const Login=styled.div`
padding:10px 12px;
line-height:1.45;
color:${({theme})=>theme.textSoft};
`
const LoginButton=styled.button`
padding:8px 14px;
background-color:transparent;
border :1px solid #3ea6ff;
color:#3ea6ff;
border-radius:999px;
font-weight:500;
margin-top:10px;
cursor:pointer;
display:flex;
align-items:center;
gap:5px;

&:hover {
  background-color:rgba(62,166,255,0.12);
}
`
const LogOutButton = styled.button`
  padding: 8px 14px;
  background-color: transparent;
  border: 1px solid #3ea6ff;
  color: #3ea6ff;
  border-radius: 999px;
  font-weight: 500;
  margin-top: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;

  &:hover {
    background-color: rgba(62, 166, 255, 0.12);
  }
`;

const User = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`;

const Avatar = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #999;
`;

const Menu = ({ darkMode, setDarkMode }) => {

const dispatch = useDispatch();

  const navigate = useNavigate();

const { currentUser } = useSelector((state) => state.user);

  return (
    <Container>
      <Wrapper>
        <Link to="/">
          <Logo>
            <Img src="/icons/yt.webp" />
            YT
          </Logo>
        </Link>
        <Link to="/">
          <Item>
            <HomeIcon /> Home
          </Item>
        </Link>
        <Link to="/trends">
          <Item>
            <ExploreIcon /> Explore
          </Item>
        </Link>
        <Link to="/subscription">
          {" "}
          <Item>
            <SubscriptionsIcon /> Subscriptions
          </Item>
        </Link>
        <HR></HR>
        <Item>
          <VideoLibraryIcon /> Library
        </Item>
        <Item>
          <HistoryIcon /> History
        </Item>
        <HR></HR>

        {currentUser ? (
          <>
            <LogOutButton onClick={()=>{
              dispatch(logout())
              navigate("/signin")
            }}>Log Out</LogOutButton>
            <User>
              <span>{currentUser.name}</span>
            </User>
          </>
        ) : (
          <>
            <Login>
              Sign in to like videos , comment and subscribe
              <Link to="/signin">
                {" "}
                <LoginButton>
                  <PersonIcon></PersonIcon>SIGN IN
                </LoginButton>
              </Link>
            </Login>
          </>
        )}

        <HR></HR>
        <Item>
          <MusicNoteIcon /> Music
        </Item>
        <Item>
          <SportsEsportsIcon /> Gaming
        </Item>
        <Item>
          <MovieIcon /> Movies
        </Item>
        <Item>
          <ArticleIcon /> News
        </Item>
        <Item>
          <LiveTvIcon /> Live
        </Item>
        <HR></HR>
        <Item>
          <SettingsIcon /> Settings
        </Item>
        <Item>
          <FlagIcon /> Report
        </Item>
        <Item>
          <HelpOutlineIcon /> Help
        </Item>
        <Item onClick={() => setDarkMode(!darkMode)}>
          <LightModeIcon />
          {darkMode ? "Light" : "Dark"} Mode
        </Item>
      </Wrapper>
    </Container>
  );
};

export default Menu;
