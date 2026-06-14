import Card from "@mui/material/Card";
import React, { useEffect, useState } from "react";
import Cards from "../components/Cards";
import styled from "styled-components";
import axios from "axios";

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 28px 22px;
  align-items: flex-start;
  justify-content: flex-start;
`;

const Explore = ({type}) => {
  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/video/${type}`);
        setVideos(res.data);
      } catch (err) {
        console.log("err:", err);
      }
    };
    fetchVideos();
  }, [type]);

  return (
    <>
      <Container>
        {videos.map((video) => (
          <Cards key={video._id} video={video}
          ></Cards>
        ))}
      </Container>
    </>
  );
};

export default Explore;
