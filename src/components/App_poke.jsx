import { useState, useEffect } from "react";
import "./App.css";

function App(){
  const [isLoading, setIsLoading] = useState(true)
  const [datas, setDatas] = useState([])
  useEffect(()=>{
    fetch("https://pokeapi.co/api/v2/pokemon?limit=1350")
    .then((response) => response.json())
    .then((json) =>{
      setDatas(json.results)
      console.log(json.results)
      setIsLoading(false)
    })
  },[])
  console.log(datas)
  return(
    <>
    <h1>Pokeman API</h1>
    <hr />
    {isLoading ? <h2>누군가 내게 니 사랑과 행복중</h2> : 
    // <select>
    //   {datas.map}
    // </select>
    <h2>하나만 고르라면 택하라면</h2>}
    <ul>
      {datas.map(
        data =><li>{data.name} <br /> {data.url}</li>
      )}
    </ul>
    </>
  )
}

export default App;