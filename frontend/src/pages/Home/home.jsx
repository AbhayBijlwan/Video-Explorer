import React, { useState } from "react";
import Menu from "../../components/Menu";
import Explore from "../../pages/Explore.jsx"
import Video from "../../pages/Video.jsx";
import Navbar from "../../components/Navbar";
import styled from "styled-components";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "../../utils/Theme.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../Login.jsx";
import ProfilePage from "../profilePage/ProfilePage.jsx";

const HomeContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.bg};
`;

const MenuContainer = styled.div`
  flex: 7;
  min-width: 0;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.bg};
  overflow-y: auto;
`;

const HomeWrapper=styled.div`
  padding: 24px;

  @media (max-width: 900px) {
    padding: 18px;
  }

  @media (max-width: 640px) {
    padding: 14px;
  }
`;

const Home = () => {

const[darkMode,setDarkMode]=useState(true)

  return (
    <>
      <MuiThemeProvider theme={darkMode ? darkTheme : lightTheme}>
        <StyledThemeProvider theme={darkMode ? darkTheme : lightTheme}>
          <HomeContainer>
            <BrowserRouter>
              <Menu darkMode={darkMode} setDarkMode={setDarkMode}></Menu>
              <MenuContainer>
                <Navbar></Navbar>

                <HomeWrapper>
                  <Routes>
                    <Route
                      path="/"
                      element={<Explore type="random"></Explore>}
                    ></Route>
                    <Route
                      path="trends"
                      element={<Explore type="trend"></Explore>}
                    ></Route>
                    <Route
                      path="subscription"
                      element={<Explore type="subcribedVideoes"></Explore>}
                    ></Route>
                    <Route path="/video/:id" element={<Video></Video>}></Route>
                    <Route path="/signin" element={<Login></Login>}></Route>
                    <Route path="/profile" element={<ProfilePage></ProfilePage>}></Route>
                  </Routes>
                </HomeWrapper>
              </MenuContainer>
            </BrowserRouter>
          </HomeContainer>
        </StyledThemeProvider>
      </MuiThemeProvider>
    </>
  );
};

export default Home;
