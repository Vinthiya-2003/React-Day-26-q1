// pages/profile/[id].js
import React from 'react';

const ProfilePage = ({ user }) => {
  if (!user) return <p>User not found</p>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Username: {user.username}</p>
      <p>Website: {user.website}</p>
    </div>
  );
};

// SSR: Fetch user data at request time
export async function getServerSideProps(context) {
  const { id } = context.params;

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user = await res.json();

    return { props: { user } };
  } catch (error) {
    return { props: { user: null } };
  }
}

export default ProfilePage;
