import React, { useEffect, useState } from 'react'
import './Player.css'
import backarrow from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom';
function Player() {
  const {id} = useParams();
  const [apidata, setapidata] = useState({
    name:"",key:"",published_at:"",type:""
  })

  const navigate = useNavigate();
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMTViYzI3ZDFlMGEzOTU4Njk0ZWU3YzJiMWI4NDA1YSIsIm5iZiI6MTc0MzE0MTI5MC4yMiwic3ViIjoiNjdlNjM5YWFhNmRkOWIwODA4MDA2NTg1Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.A8RlHRVuFSzKzxSGvzqfLLJfDgg3pQa0SqDI12T9CjY'
    }
  };
  

  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setapidata(res.results[0]))
    .catch(err => console.error(err));
  },[])
  
  return (
    <div className='player'>
     <img src={backarrow} alt="" onClick={()=>navigate('/')}/>

     <iframe src={`https://www.youtube.com/embed/${apidata.key}`} width='90%' height='90%' title='trailer' allowFullScreen frameborder="0"></iframe>

     <div className="playerinfo">
      <p>{apidata.published_at}</p>
      <p>{apidata.name}</p>
      <p>{apidata.type}</p>
     </div>
    </div>
  )
}

export default Player
