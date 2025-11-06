import { createBrowserRouter } from "react-router-dom";
import MenuPage from "../pages/MenuPage";
import MissionaryFormPage from "../pages/FormPages/MissionaryFormPage";
import DonorFormPage from "../pages/FormPages/DonorFormPage";
import ResetLinkFormPage from "../pages/FormPages/ResetLinkFormPage";
import NotFoundPage from "../pages/NotFoundPage";
import AdminFormPage from "../pages/FormPages/AdminFormPage";
import Layout from "../layout/Layout";
import MissionaryHomePage from "../pages/HomePage/MissionaryHomePage";

const router = createBrowserRouter([
    {
        path: "/",
        children: [
            {
                path: "",
                element: <MenuPage />
            },
            {
                path: "missionarySignPage",
                element: <MissionaryFormPage />
            },
            {
                path: "donorSignPage",
                element: <DonorFormPage />
            },
            {
                path: "resetForm",
                element: <ResetLinkFormPage />
            },
            {
                path: "*",
                element: <NotFoundPage />
            },
            {
                path: "authAdmin",
                element: <AdminFormPage />
            },
            {
                path: "logado",
                element: <Layout />,
                children: [
                    {
                        path: "home",
                        element: <MissionaryHomePage />
                    }
                ]
            }
        ]
    }

]);

export default router;