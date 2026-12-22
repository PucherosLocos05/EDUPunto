import Pusher from 'pusher-js';

const pusher = new Pusher(process.env.PUSHER_KEY, {
  cluster: process.env.PUSHER_CLUSTER,
  encrypted: true,
  authEndpoint: process.env.PUSHER_AUTH_ENDPOINT
});

pusher.connection.bind('connected', function() {
  console.log('Pusher connected!');
});

export default ({ app }, inject) => {
  inject('pusher', pusher);
};
