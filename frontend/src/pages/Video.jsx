import React, { useEffect,useState } from "react";
import styled from "styled-components";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import SaveIcon from "@mui/icons-material/Save";
import ShareIcon from "@mui/icons-material/Share";
import Comments from "../components/Comments";
import Card from "@mui/material/Card";
import Cards from "../components/Cards";
import { useLocation } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import { format } from "timeago.js";
import axios from "axios";
import { fetchFail,fetchStart,fetchSuccess ,dislike,like } from "../redux/videoSlice";
import { subscription } from "../redux/userSlice";

const Container = styled.div`
  display: flex;
  gap: 28px;
  max-width: 1280px;
  margin: auto;
  align-items: flex-start;

  @media (max-width: 980px) {
    flex-direction: column;
  }
`;

const Content = styled.div`
  flex: 5;
  min-width: 0;
`;

const Recommendation = styled.div`
  flex: 2;
  width: 100%;
`;

const VideoWrapper = styled.div`
  position: relative;
  padding-top: 56.25%; /* 16:9 ratio */
  overflow: hidden;
  border-radius: 8px;
  background: #000;
  box-shadow: 0 18px 55px rgba(0, 0, 0, 0.28);
`;

const Title = styled.h1`
  font-size: clamp(20px, 2.2vw, 26px);
  line-height: 1.25;
  font-weight: 700;
  margin-top: 22px;
  margin-bottom: 12px;
  color: ${({ theme }) => theme.text};
`;
const Details = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 760px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const Info = styled.span`
  color: ${({ theme }) => theme.textSoft};
  font-size: 14px;
`;

const Buttons = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  color: ${({ theme }) => theme.text};
`;

const Button = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.bgLighter};
  transition: background-color 160ms ease, transform 160ms ease;

  &:hover {
    background-color: ${({ theme }) => theme.soft};
    transform: translateY(-1px);
  }
`;

const Hr = styled.hr`
  margin: 15px 0px;
  border: 0.5px solid ${({ theme }) => theme.soft};
`;

const VideoImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain; /* 🔥 prevents zoom/crop */
`;

const VideoFrame = styled.video`
max-height: 720px;
width: 100%;
object-fit: cover;
`;

const Channel = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: flex-start;
`;

const ChannelInfo = styled.div`
display:flex;
gap:14px;
min-width:0;
`;
const Image = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
`;

const ChannelDetail = styled.div`
  display: flex;
  flex-direction: column;
  color: ${({ theme }) => theme.text};
`;

const ChannelName = styled.span`
  font-weight: 700;
`;

const ChannelCounter = styled.span`
margin-top:5px;
margin-bottom:5px;
color:${({ theme }) => theme.textSoft};
font-size:12px;
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 1.55;
  margin: 8px 0 0;
`;

const Subscribe = styled.button`
  background-color: #ff0033;
  font-weight: 700;
  color: white;
  border: none;
  border-radius: 999px;
  height: max-content;
  cursor: pointer;
  padding: 10px 18px;
  text-transform: uppercase;

  &:hover {
    background-color: #d9002b;
  }
`;

const Video = () => {
  const { currentUser } = useSelector((state) => state.user);
  const { currentVideo } = useSelector((state) => state.video);
  const dispatch = useDispatch();

  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const path = useLocation().pathname.split("/")[2];

  const [channel, setChannel] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(fetchStart());
        console.log("path:", path);
        const videoRes = await axios.get(`${BASE_URL}/video/find/${path}`);
        const channelRes = await axios.get(
          `${BASE_URL}/users/${videoRes.data.userId}`,
        );

        setChannel(channelRes.data);
        dispatch(fetchSuccess(videoRes.data));
        console.log("Video data:", videoRes.data);
      } catch (error) {
        console.error("Error fetching video data:", error);
        dispatch(fetchFail());
      }
    };
    fetchData();
  }, [BASE_URL, path, dispatch]);

const handleLike = async () => {
  if (!currentUser || !currentVideo?._id) return;

  await axios.put(
    `${BASE_URL}/users/like/${currentVideo._id}`,
    {},
    { withCredentials: true }, // ✅ IMPORTANT
  );
  dispatch(like(currentUser._id));
};

const handleDislike = async () => {
  if (!currentUser || !currentVideo?._id) return;

  await axios.put(
    `${BASE_URL}/users/dislike/${currentVideo._id}`,
    {},
    { withCredentials: true }, // ✅ IMPORTANT
  );
  dispatch(dislike(currentUser._id));
};

const handleSubscribe = async () => {
  if (!currentUser || !channel?._id) return;

  currentUser.subscribedUsers?.includes(channel._id)
    ? await axios.put(
        `${BASE_URL}/users/unsub/${channel._id}`,
        {},
        { withCredentials: true },
      )
    : await axios.put(
        `${BASE_URL}/users/sub/${channel._id}`,
        {},
        { withCredentials: true },
      );
  dispatch(subscription(channel._id));
}

  return (
    <>
      <Container>
        <Content>
          <VideoWrapper>
            {/* <VideoImage src="/icons/explore.jpeg" /> */}
            {currentVideo?.videoUrl && <VideoFrame src={currentVideo.videoUrl} controls></VideoFrame>}
          </VideoWrapper>
          <Title>{currentVideo?.title}</Title>
          <Details>
            <Info>
              {currentVideo?.views} views * {format(currentVideo?.createdAt)}
            </Info>
            <Buttons>
              <Button onClick={handleLike}>
                {currentVideo?.likes?.includes(currentUser?._id) ? (
                  <ThumbUpOffAltIcon style={{ color: "blue" }} />
                ) : (
                  <ThumbUpOffAltIcon></ThumbUpOffAltIcon>
                )}
                {currentVideo?.likes?.length}
              </Button>
              <Button onClick={handleDislike}>
                {currentVideo?.dislikes?.includes(currentUser?._id) ? (
                  <ThumbDownOffAltIcon style={{ color: "blue" }} />
                ) : (
                  <ThumbDownOffAltIcon></ThumbDownOffAltIcon>
                )}
                {currentVideo?.dislikes?.length}
              </Button>
              <Button>
                <SaveIcon></SaveIcon>Save
              </Button>
              <Button>
                <ShareIcon></ShareIcon>Share
              </Button>
            </Buttons>
          </Details>
          <Hr></Hr>
          <Channel>
            <ChannelInfo>
              <Image src={channel.img}></Image>
              <ChannelDetail>
                <ChannelName>{channel.name}</ChannelName>
                <ChannelCounter>{channel.subscribers} subscribers</ChannelCounter>
                <Description>{currentVideo?.desc}</Description>
              </ChannelDetail>
            </ChannelInfo>
            <Subscribe onClick={handleSubscribe}>{currentUser?.subscribedUsers?.includes(channel?._id)?"SUBSCRIBED":"SUBSCRIBE"}</Subscribe>
          </Channel>
          <Hr></Hr>
          <Comments videoId={currentVideo?._id}></Comments>
        </Content>
        <Recommendation>
          {/* <Cards type="small"></Cards>
          <Cards type="small"></Cards>
          <Cards type="small"></Cards>
          <Cards type="small"></Cards>
          <Cards type="small"></Cards> */}
          {/* <Cards  video={currentVideo}></Cards> */}
        </Recommendation>
      </Container>
    </>
  );
};

export default Video;
