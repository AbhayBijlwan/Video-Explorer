import React, { useState } from "react";
import styled from "styled-components";
import PersonIcon from "@mui/icons-material/Person";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutIcon from "@mui/icons-material/Logout";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import VideoCallOutlinedIcon from "@mui/icons-material/VideoCallOutlined";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Upload from "./Upload.jsx";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/userSlice";
import { useDispatch } from "react-redux";

const Container = styled.div`
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: ${({ theme }) => theme.bg};
  height: 56px;
  border-bottom: 1px solid ${({ theme }) => theme.soft};
  backdrop-filter: blur(14px);
`;

const SearchContainer = styled.div`
  width: 30%;
  position: absolute;
  left: 0;
  right: 0;
  margin: auto;
  align-items: center;
  display: flex;
  justify-content: space-between;
  padding: 5px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.soft};
  background-color: ${({ theme }) => theme.bgLighter};
  color: ${({ theme }) => theme.textSoft};

  @media (max-width: 760px) {
    left: 14px;
    right: auto;
    width: 52%;
  }
`;

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  padding: 0 16px;
`;

const Input = styled.input`
  background-color: transparent;
  outline: none;
  border: none;
  color: ${({ theme }) => theme.text};
  width: 100%;

  &::placeholder {
    color: ${({ theme }) => theme.textSoft};
  }
`;

const LoginButton = styled.button`
  padding: 8px 14px;
  background-color: transparent;
  border: 1px solid #3ea6ff;
  color: #3ea6ff;
  border-radius: 999px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  margin-right: 10px;

  &:hover {
    background-color: rgba(62, 166, 255, 0.12);
  }
`;

const UserWrapper = styled.div`
  position: relative;
`;

const User = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  padding-right: 10px;
  cursor: pointer;
`;

const Avatar = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #999;
`;

const Dropdown = styled.div`
  position: absolute;
  top: 45px;
  right: 0;
  width: 180px;
  background-color: ${({ theme }) => theme.bgLighter};
  border: 1px solid ${({ theme }) => theme.soft};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

const DropdownItem = styled.div`
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: ${({ theme }) => theme.text};

  &:hover {
    background-color: ${({ theme }) => theme.soft};
  }
`;

const Navbar = () => {
  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [openUpload, setOpenUpload] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
      <Container>
        <Wrapper>
          <SearchContainer>
            <Input placeholder="Search" />
            <SearchIcon />
          </SearchContainer>

          {currentUser ? (
            <UserWrapper>
              <User onClick={() => setOpenMenu(!openMenu)}>
                <VideoCallOutlinedIcon
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenUpload(true);
                  }}
                />

                <Avatar src={currentUser.img} />

                <span>{currentUser.name}</span>

                <KeyboardArrowDownIcon />
              </User>

              {openMenu && (
                <Dropdown>
                  <DropdownItem
                    onClick={() => {
                      navigate("/profile");
                    }}
                  >
                    <AccountCircleIcon />
                    Profile
                  </DropdownItem>

                  <DropdownItem
                    onClick={() => {
                         dispatch(logout())
                      navigate("/signin");
                    }}
                  >
                    <LogoutIcon />
                    Logout
                  </DropdownItem>
                </Dropdown>
              )}
            </UserWrapper>
          ) : (
            <Link to="/signin">
              <LoginButton>
                <PersonIcon />
                SIGN IN
              </LoginButton>
            </Link>
          )}
        </Wrapper>
      </Container>

      {openUpload && <Upload setOpen={setOpenUpload} />}
    </>
  );
};

export default Navbar;
