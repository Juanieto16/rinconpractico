import React from "react";
import ReactDOM from "react-dom/client";
import './style/mystyles.css'
//import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import MiRouter from "./components/router";
import 'bootstrap/dist/css/bootstrap.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <MiRouter />
  </BrowserRouter>
);

//reportWebVitals();
