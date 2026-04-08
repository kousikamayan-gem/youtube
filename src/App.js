
import Body from "./components/Body";
import Head from "./components/Head";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainContainer from "./components/MainContainer";
import WatchPage from "./components/WatchPage";
import Demo from "./components/Demo";

function App() {

  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Body/>,
      children: [
        {path: "/",
        element: <MainContainer/>},
        {
          path:"/watch?",
          element: <WatchPage/>
        },
        {
          path:"/demo",
          element: <Demo/>
        }

      ]

    }
  ])
  return (
      <div className="">
        <Head />
        <RouterProvider router={appRouter} />
      </div>
  );
}

export default App;
