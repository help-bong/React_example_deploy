import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

function Detail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  const getMovie = async () => {
    const response = await fetch(`http://localhost:3000/movies/${id}`)
    const json = await response.json()
    setMovie(json)
  }

  useEffect(() => {
    getMovie()
  }, [])

  if (!movie) return <p>Loading...</p>

  return (
    <div>
        <div>
            <h1>무비 디테일</h1>
        </div>
      <img src={movie.poster} alt="poster" width="400px" />
      <h1>{movie.title}</h1>
      <h3>감독: {movie.director}</h3>

      <h4>장르</h4>
      <ul>
        {movie.genres.map((genre, index) => (
          <li key={index}>{genre}</li>
        ))}
      </ul>

      <h4>출연진</h4>
      <ul>
        {movie.casting.map((actor, index) => (
          <li key={index}>{actor}</li>
        ))}
      </ul>
    </div>
  )
}

export default Detail;