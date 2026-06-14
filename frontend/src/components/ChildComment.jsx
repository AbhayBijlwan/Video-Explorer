import React, { useEffect } from "react";
import styled from "styled-components";
import { useState } from "react";
import axios from "axios";

const Container=styled.div`
display:flex;
gap:12px;
margin:28px 0px;
`
const Avatar=styled.img`width:50px;
height:50px;
border-radius:50%;
object-fit:cover;`

const Details=styled.div`
display :flex;
flex-direction:column;
gap:8px;
color:${({theme})=>theme.text};
`

const Name=styled.span`
font-size:13px;
font-weight:500;
`

const Date=styled.span`
font-size:13px;
font-weight:500;
color:${({theme})=>theme.textSoft};
margin-left:5px;
`

const Text=styled.span`
font-size:14px;
line-height:1.55;
`

const ChildComment = ({ comment }) => {

  const [channel, setChannel] = useState({});

  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

useEffect(() => {
  const fetchChannel = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/users/${comment.userId}`);
      setChannel(res.data);
    } catch (err) {
      console.log(err);
    }
  };
  fetchChannel();
}, [comment.userId]);

  return (
    <>
      <Container>
        <Avatar src={channel.img || "/icons/yt.webp"}></Avatar>
        <Details>
          <Name>
            {channel.name}
            <Date>1 Day Ago</Date>
          </Name>
          <Text>
 {comment?.desc}
          </Text>
        </Details>
      </Container>
    </>
  );
};

export default ChildComment
