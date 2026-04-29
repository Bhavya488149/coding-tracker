import axios from 'axios';

const query = `query {
  matchedUser(username: "itsnarutouzumaki") {
    submitStats {
      acSubmissionNum {
        difficulty
        count
      }
    }
    contestBadge {
      rating
      globalRanking
    }
  }
}`;

axios.post('https://leetcode.com/graphql', { query })
  .then(res => console.log('SUCCESS', JSON.stringify(res.data, null, 2)))
  .catch(err => {
    console.error('STATUS', err.response?.status);
    console.error('DATA', err.response?.data);
    console.error('ERR', err.message);
  });
