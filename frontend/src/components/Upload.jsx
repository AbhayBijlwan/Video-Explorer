import React, { use, useEffect } from "react";
import styled from "styled-components";

const Container = styled.div`
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: #000000a7;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  const Wrapper = styled.div`
    width: 600px;
    height: 600px;
    background-color: ${({ theme }) => theme.bgLighter};
    color: ${({ theme }) => theme.text};
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    position: relative;
  `;
  const Close = styled.div`
    position: absolute;
    top: 10px;
    right: 10px;
    cursor: pointer;
  `;

  const Title = styled.h1`
    text-align: center;
    font-size: clamp(20px, 2.2vw, 26px);
    line-height: 1.25;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
  `;

  const Input = styled.input`
    border: none;
    border-bottom: 1px solid ${({ theme }) => theme.soft};
    background-color: transparent;
    padding: 10px 4px;
    outline: none;
    width: 100%;
    color: ${({ theme }) => theme.text};
  `;
  const Desc = styled.textarea`
    border: none;
    border-bottom: 1px solid ${({ theme }) => theme.soft};
    background-color: transparent;
    padding: 10px 4px;
    outline: none;
    width: 100%;
    color: ${({ theme }) => theme.text};
  `;

  const Button = styled.button`
    border: none;
    border-radius: 3px;
    background-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.text};
    padding: 10px 20px;
    cursor: pointer;
  `;

  const Label = styled.label`
    font-size: 14px;
    color: ${({ theme }) => theme.textSoft};
  `;


const Upload = ({ setOpen }) => {

const [img, setImg] = React.useState(null);
const [video, setVideo] = React.useState(null);
const [imgPerc, setImgPerc] = React.useState(0);
const [videoPerc, setVideoPerc] = React.useState(0);
const [title, setTitle] = React.useState("");
const [desc, setDesc] = React.useState("");
const [tags, setTags] = React.useState([]);

const handleTags = (e) => {
    setTags(e.target.value.split(","));
};

useEffect(() => {
uploadFile(video, "videoUrl");
}, [video]);

useEffect(() => {
uploadFile(img, "imgUrl");
}, [img]);

const uploadFile = (file, urlType) => {

}


  return (
    <Container>
      <Wrapper>
        <Close onClick={() => setOpen(false)}>x</Close>
        <Title>Upload a New Video</Title>
        <Label>Video File</Label>
        <Input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0])} />
        <Input type="text" placeholder="Video Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Desc placeholder="Video Description" rows={8} value={desc} onChange={(e) => setDesc(e.target.value)} />
        <Input type="text" placeholder="Tags (comma separated)" value={tags.join(", ")} onChange={(e) => setTags(e.target.value.split(", ").map((tag) => tag.trim()))} />
        <Label>Video Thumbnail</Label>
        <Input type="file" accept="image/*" onChange={(e) => setImg(e.target.files[0])} />
        <Button>Upload Video</Button>
      </Wrapper>
    </Container>
  );
}
export default Upload;
