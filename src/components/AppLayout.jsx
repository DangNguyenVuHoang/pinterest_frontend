import { Outlet } from "react-router-dom";
import Header from "./Header";

export default function AppLayout() {
  return (
    <div>
      <Header />
      <div style={{ paddingTop: 10 }}>
        <Outlet />
      </div>
    </div>
  );
}
