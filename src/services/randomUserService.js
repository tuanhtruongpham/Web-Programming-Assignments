import axios from 'axios';

const RANDOM_USER_URL = 'https://randomuser.me/api/';

export async function getRandomUsers(count = 10) {
  const response = await axios.get(RANDOM_USER_URL, {
    params: {
      results: count,
    },
  });

  return response.data.results.map((user) => ({
    id: user.login.uuid,
    avatar: user.picture.large,
    fullName: `${user.name.first} ${user.name.last}`,
    email: user.email,
    country: user.location.country,
  }));
}
