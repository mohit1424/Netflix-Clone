import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom';
function TitleCards({title,category}) {
  const [apidata, setapidata] = useState([])
  const cardref = useRef();
  const imgurl = 'https://image.tmdb.org/t/p/w500';

  const handlewheel = (event)=>{
    event.preventDefault();
    cardref.current.scrollLeft +=event.deltaY;
  }

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMTViYzI3ZDFlMGEzOTU4Njk0ZWU3YzJiMWI4NDA1YSIsIm5iZiI6MTc0MzE0MTI5MC4yMiwic3ViIjoiNjdlNjM5YWFhNmRkOWIwODA4MDA2NTg1Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.A8RlHRVuFSzKzxSGvzqfLLJfDgg3pQa0SqDI12T9CjY'
    }
  };
  

  useEffect(() => {
   
  cardref.current.addEventListener('wheel',handlewheel)

  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setapidata(res.results))
  .catch(err => console.error(err));
  
  }, [])


  
  
  return (
    <div className='titlecards'>
      <h2>{title?title:"Popular on Netflix"}</h2>

      <div className="card-list" ref={cardref}>
        {apidata.map((card,index)=>{
          return  <Link to={`/player/${card.id}`} className="card" key={index} >
            <img src={`${imgurl}${card.backdrop_path}`} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards
