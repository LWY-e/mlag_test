import { useRoutes } from 'react-router-dom';
import routes from './routes/routes';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const App = () => {
  const element = useRoutes(routes);
  return element;
};

export default App;
