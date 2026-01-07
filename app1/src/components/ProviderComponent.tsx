import UserContext from "host/store";
import { useContext } from "react";
import "./ProviderComponent.css";

const Provider: React.FC = () => {
  const user = useContext(UserContext);
  return (
    <div className="container" style={{ width: "100vw" }}>
      <div className="icon-container">
        <img
          src="https://module-federation.io/svg.svg"
          alt="logo"
          className="logo-image"
        />
      </div>
      <h1 className="title">Hello {user.name}</h1>
    </div>
  );
};

export default Provider;
