import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: 5,
  duration: '30s',
};

export default function () {
  const response = http.get('http://localhost:4000/api/markets');
  check(response, {
    'status is 200': (r) => r.status === 200,
  });
  sleep(1);
}
