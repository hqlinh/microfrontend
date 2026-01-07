import { createContext } from "react";

const UserContext = createContext({
  name: "zz",
  age: 0,
});

console.log("Create UserContext", UserContext);

export default UserContext;
