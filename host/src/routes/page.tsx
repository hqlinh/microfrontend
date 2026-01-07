import UserContext from "@/store";
import "./index.css";
const Provider = lazy(() => import("app1"));
import { lazy, Suspense, useContext, useEffect, useState } from "react";

const Index = () => {
  const [user, setUser] = useState<{ name: string; age: number }>({
    name: "John23",
    age: 30,
  });
  useEffect(() => {
    setUser({ name: "Johnui", age: 30 });
  }, []);
  return (
    <UserContext.Provider value={user}>
      <div className="container-box">
        <link
          rel="icon"
          type="image/x-icon"
          href="https://lf3-static.bytednsdoc.com/obj/eden-cn/uhbfnupenuhf/favicon.ico"
        />

        <div className="landing-page">
          <Top />
          <Suspense fallback={<div>Loading...</div>}>
            <Provider />
          </Suspense>
        </div>
      </div>
    </UserContext.Provider>
  );
};

const Top = () => {
  const { name } = useContext(UserContext);
  return (
    <div>
      <h1>Top {name}</h1>
    </div>
  );
};

export default Index;
