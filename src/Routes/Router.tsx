import { createBrowserRouter } from 'react-router';
import Root from '../Layout/Root';
import Task from '@/Pages/Task';
import Users from '@/Pages/Users';
const Router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        Component: Task,
      },
      {
        path: '/task',
        Component: Task,
      },
      {
        path: '/users',
        Component: Users,
      },
    ],
  },
]);

export default Router;
