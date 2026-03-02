import { useState, useEffect } from 'react'


import './App.css'

function App() {
 
  const [albums, setAlbums] = useState([])

  const buscarAlbums = async () =>{
     try{
      //fazer requisição
      const response = await fetch('https://jsonplaceholder.typicode.com/albums')//endereço da API
      //converter para json
       const data = await response.json()
      //atualizar estado
      setAlbums(data)
    }catch(error){
      console.log("Erro ao buscar dados", error)
    }
}
//executa quando o componete é carregado
useEffect( () => {
  buscarAlbums()
},[] )

   

  return (
    <>
     <div style={{padding:"20px"}}>
    <h2> Lista de Álbuns</h2>
    {albums.map(album => (
      <li key={album.id}>
        <strong>ID:</strong> {album.id} -
        <strong>Título</strong> {album.title} 
      </li>
    ))}
    </div>
    </>
  )
}

export default App
