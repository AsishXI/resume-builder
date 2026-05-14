import { useState } from "react";
import InputForm from "./components/InputForm";
import ResOutput from "./components/ResOutput";
import "./App.css";

function App() {
  const[resoutput,setResoutput] = useState("");
  const[loading,setLoading] = useState(false);

  return(
    <div className="container">
      <h1>AI Resume Builder</h1>
      <div className="box">
        <InputForm setResoutput = {setResoutput} setLoading = {setLoading} loading = {loading}/>
        <ResOutput resoutput = {resoutput} loading = {loading}/>
      </div>
    </div>
  )
}

export default App;