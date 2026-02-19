import Reactotron, { openInEditor, networking } from 'reactotron-react-native';

const reactotron = Reactotron.configure({
  name: 'SmartHomeGallery',
  host: '192.168.0.7', // or your machine's IP for physical device
  //192.168.1.7, localhost
  //192.168.1.9 - 605_2.4Ghz
  //192.168.1.7 - 601_5Ghz
  //iPhone 15 - 172.20.10.3
})
  .use(openInEditor())
  .useReactNative()
  .use(networking())
  .connect();

export default reactotron;