import React from "react";
import styles from "./ProfilePage.module.css";
import { useSelector } from "react-redux";

const ProfilePage = () => {
  const { currentUser } = useSelector((state) => state.user);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.topSection}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile"
            className={styles.avatar}
          />

          <div className={styles.userInfo}>
            <h1>{currentUser?.name}</h1>
            <p>{currentUser?.email}</p>
          </div>
        </div>

        <div className={styles.infoSection}>
          <div className={styles.infoBox}>
            <span className={styles.label}>User ID</span>
            <span className={styles.value}>{currentUser?._id}</span>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.label}>Subscribers</span>
            <span className={styles.value}>{currentUser?.subscribers}</span>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.label}>Subscribed Channels</span>
            <span className={styles.value}>
              {currentUser?.subscribedUsers?.length}
            </span>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.label}>Created At</span>
            <span className={styles.value}>
              {new Date(currentUser?.createdAt).toLocaleString()}
            </span>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.label}>Last Updated</span>
            <span className={styles.value}>
              {new Date(currentUser?.updatedAt).toLocaleString()}
            </span>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.label}>Version</span>
            <span className={styles.value}>{currentUser?.__v}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
