import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/landingPage";
import Home from '../App';
import Hardware from "../pages/hardware";
import Software from "../pages/software";
import Tutoriales from "../pages/tutoriales";
//import ProtectRoute from "../pages/protectRoute";
import Contact from '../pages/contact';
import LegalNotice from '../pages/legalNotice';
import CookiesPolicy from '../pages/cookiesPolicy';
import PdfViewerPage from '../pages/pdfviewerpage';
import NotFound from "../pages/notFound";

/********* */
import Dashboard from "../pages/dashboard";
import Profile from "../pages/profile";
import UsernameView from "../pages/usernameView";
import Login from "../pages/login";
import EditProfile from "../pages/editProfile";
import SignOut from "../pages/signout";
import UpForm from "../pages/upForm";
//import PdfViewer from "./pdfviewer";


const MiRouter = () => (
    <Routes>
      {/* Landing Page como vista inicial */}
      <Route path="/" element={<LandingPage />} />

      {/* Páginas del menú navegable de navbar.jsx */}
      <Route path="/home" element={<Home />} />
      <Route path="/hardware" element={<Hardware />} />
      <Route path="/software" element={<Software />} />
      <Route path="/tutoriales" element={<Tutoriales />} /> 
      {/* Acceso a elemento protegido tutoriales    
      <Route path="/tutoriales" element={<ProtectRoute><Tutoriales /></ProtectRoute>} />      
      */} 

      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />      

      
      {/* Páginas del menú navegable de footer.jsx */}
      <Route path="/legalnotice" element={<LegalNotice />} />
      <Route path="/cookiesPolicy" element={<CookiesPolicy />} />      


    {/* Páginas del autenticacion-Seguridad */}
    <Route path="choose-username" element={<UsernameView />} />
    <Route path="/security/upform" element={< UpForm/>} />
    <Route path="/pdf" element={<PdfViewerPage/>} />

     {/* 
        <Route path="/pdf/:fileName" element={<PdfViewerPage/>} /> 
      <Route path="/" element={<App />} />  
      <Route path="login" element={<LoginV2 />} />   */}
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="dashboard/profile" element={<EditProfile />} />
      <Route path="signout" element={<SignOut />} />
      <Route path="u/:username" element={<Profile />} />
      
       {/* Página de error 404 */}
      <Route path="*" element={<NotFound />} />

    </Routes>
);

export default MiRouter;