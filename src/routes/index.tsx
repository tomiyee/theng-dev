import { FC } from 'react';
import { useRoutes } from 'react-router-dom';
import HomeRoute from './HomeRoute';
import MainRoutes from './MainRoutes';
import usePageviews from '../hooks/usePageviews';

const Routes: FC = () => {
  usePageviews();
  return useRoutes([HomeRoute, MainRoutes]);
};
export default Routes;
