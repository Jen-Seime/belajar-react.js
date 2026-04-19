import { RouterProvider } from "react-router-dom"
import router from "./routers"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"


const App = () => {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router}/>
    </QueryClientProvider>
  )
}

export default App