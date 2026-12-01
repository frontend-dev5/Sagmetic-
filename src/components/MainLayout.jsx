import Header from "../components/sagmetic/Header";
import ContactAndFooterSection from "../components/sagmetic/ContactAndFooterSection";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <ContactAndFooterSection />
    </>
  );
}
