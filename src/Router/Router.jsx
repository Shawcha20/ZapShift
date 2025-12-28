import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home/Home/Home";
import Coverage from "../Pages/Coverage/Coverage";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import PrivateRoutes from "../Routes/Private/PrivateRoutes";
import BeARider from "../Pages/Be-A-Rider/BeARider";
import SendParcel from "../Pages/SendParcel/SendParcel";


export const Router= createBrowserRouter([
    {
        path:"/",
        Component:RootLayout,
        children:[
            {
                index:true,
                Component:Home
            },
            {
                path:"coverage",
                loader:()=>fetch("/warehouses.json"),
                Component:Coverage
            },
            {
                path:"be-a-rider",
                element:<PrivateRoutes><BeARider></BeARider></PrivateRoutes>
            },
            {
                path:"send-parcel",
                element:<PrivateRoutes><SendParcel></SendParcel></PrivateRoutes>
            }
        ]
    },
    {
        path:"/",
        Component:AuthLayout,
        children:[
            {
                path:"login",
                Component:Login
            },
            {
                path:"register",
                Component:Register
            }
        ]
    }
])