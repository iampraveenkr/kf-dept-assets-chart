import { Fragment, useEffect, useState } from "react";
import KFSDK from "@kissflow/lowcode-client-sdk";
import './App.css';
import DepartmentAssets from "./DepartmentAssets.jsx";

function App() {
  const [kf, setKf] = useState();

  useEffect(() => {
    setTimeout(() => {
      loadKfSdk();
    }, 200);
  }, []);

  async function loadKfSdk() {
    let kf = await KFSDK.initialize();
    window.kf = kf;
    setKf(kf);
  }
 
  return <Fragment>{kf && <DepartmentAssets />}</Fragment>;
}

export default App;
