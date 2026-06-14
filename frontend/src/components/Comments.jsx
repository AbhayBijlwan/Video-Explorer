import React from "react";
import styled from "styled-components";
import ChildComment from "./ChildComment";
import { current } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import axios from "axios";

const Container = styled.div`
  padding-top: 4px;
`;

const NewComment = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
`;

const Input = styled.input`
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.soft};
  background-color: transparent;
  padding: 10px 4px;
  outline: none;
  width: 100%;
  color: ${({ theme }) => theme.text};

  &:focus {
    border-bottom-color: #3ea6ff;
  }
`;

const Comments = ({ videoId }) => {
  const { currentUser } = useSelector((state) => state.user);

  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const [comments, setComments] = useState([]);

  useEffect(() => {
    if (!videoId) return; // ✅ safe inside hook

    const fetchComments = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/comments/${videoId}`);
        setComments(res.data);
      } catch (error) {
        console.error("Error fetching video data:", error);
      }
    };
    fetchComments();
  }, [videoId]);

  // ✅ SAFE conditional render AFTER hooks
  if (!videoId) return <div>Loading comments...</div>;

  return (
    <>
      <Container>
        <NewComment>
          <Avatar src={currentUser?.img}></Avatar>
          <Input placeholder="Add A Comment"></Input>
        </NewComment>
        {comments.map((comment) => {
          return (
            <ChildComment key={comment._id} comment={comment}></ChildComment>
          );
        })}
      </Container>
    </>
  );
};;

export default Comments;
