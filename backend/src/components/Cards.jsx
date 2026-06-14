import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { format } from "timeago.js";
import axios from "axios";
import { useState,useEffect } from "react";

const Container=styled.div`
width:${(props)=>props.type !=="small" && "min(100%, 340px)"};
margin-bottom:${(props)=>props.type==="small" ? "14px":"10px"};
cursor:pointer;
display:${(props)=>props.type==="small" && "flex"};
gap:12px;
border-radius:8px;
transition:transform 180ms ease, opacity 180ms ease;

&:hover {
  transform: translateY(-3px);
}
`

const Details=styled.div`
display:flex;
gap:12px;
margin-top:${(props)=>props.type==="small" ? "0px":"14px"};
flex:1;
`

const ChannelImg=styled.img`
width:36px;
height:36px;
border-radius:50%;
background-color:#999;
display:${(props)=>props.type==="small" && "none"}
`

const Image=styled.img`
width:100%;
height:${(props)=>props.type==="small" ? "104px":"190px"};
background-color:${({theme})=>theme.soft};
flex:1;
object-fit:cover;
border-radius:8px;
box-shadow:0 10px 30px rgba(0,0,0,0.14);
`

const Texts =styled.div`
margin:0px;
padding:0px;
min-width:0;
`

const Title =styled.h1`
font-size:15px;
line-height:1.35;
font-weight:600;
margin:0;
color:${({theme})=>theme.text};
display:-webkit-box;
-webkit-line-clamp:2;
-webkit-box-orient:vertical;
overflow:hidden;
`

const Channel =styled.h2`
font-size:13px;
font-weight:500;
margin:8px 0px 4px;
color:${({theme})=>theme.textSoft};
`

const Info =styled.div`
font-size:13px;
color:${({theme})=>theme.textSoft};
`

const Cards=({type ,video})=>{
  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const [channels, setChannels] = useState({});

  useEffect(() => {
    const fetchChannel= async () => {
      try {
        const res = await axios.get(`${BASE_URL}/users/${video.userId}`);
        setChannels(res.data);
        console.log("res:",res.data)
      } catch (err) {
        console.log("err:", err);
      }
    };
    fetchChannel();
  }, [video.userId]);

    return (<>
    <Link to={`/video/${video._id}`} style={{textDecoration:"none", color:"inherit"}}>
    <Container type={type}>
        <Image type={type} src={video.imgUrl}></Image>
        <Details type={type}>
<ChannelImg  type={type}  src={channels.img} ></ChannelImg>
    <Texts>
        <Title>{video.title}</Title>
        <Channel>{channels.name}</Channel>
        <Info>{video.views} * {format(video.createdAt)}</Info>
    </Texts>
        </Details>
        </Container>
 </Link>
    </>)
}

export default Cards;
