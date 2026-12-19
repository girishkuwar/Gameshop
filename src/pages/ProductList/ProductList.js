import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import supabase from '../../config/supabaseclient'
import Loader from '../../components/Loader'
import Pagination from './Pagination'
import Notification from '../../components/Notification'
import './productlist.css'


const ProductList = () => {
  const [games, setgames] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setcategory] = useState("");
  const [catlist, setcatList] = useState([]);
  const [currentpage, setCurrentpage] = useState(1);
  const [recordsperpage, setrecordperpage] = useState(8);
  const [msg, setMsg] = useState('');


  const fetchgames = async () => {
    const { data, error } = await supabase
      .from("games")
      .select()

    if (error) {
      console.log(error)
      setMsg("Error")
    }
    if (data) {
      console.log(data);
      setgames(data);
    }
  }

  const fetchCate = async () => {
    const { data, error } = await supabase
      .from("category")
      .select()

    if (error) {
      console.log(error)
    }
    if (data) {
      setcatList(data);
      console.log(data);
    }
  }


  const getCount = async () => {
    const { error, data, count } = await supabase
      .from('games')
      .select('*', { count: 'exact' })
  }

  const getCategoryvisegame = async (category) => {

    if (category.length < 1) {
      window.location.reload();
    }
    const { data, error } = await supabase
      .from('games')
      .select()
      .eq('cat_id', category)

    if (data) {
      setgames(data);
    }
    setCurrentpage(1);
  }


  useEffect(() => {
    getCount();
    fetchgames();
    fetchCate();
    console.log(window.screen.width);
    if (window.screen.width >= 1230) {
      setrecordperpage(10);
    }

  }, [])


  const indexOflastgame = currentpage * recordsperpage;
  const indexOfFirstgame = indexOflastgame - recordsperpage;
  const currentGames = games.slice(indexOfFirstgame, indexOflastgame);
  const searchResults = query.trim()
    ? games.filter((game) => game.name?.toLowerCase().includes(query.trim().toLowerCase()))
    : [];


  return (<>
    <Notification msg={msg} />
    <div className="productlist-shell">
      <div className="toolbar">
        <div className="search-bar">
          <input type="text" placeholder='search game' value={query} onChange={(e) => setQuery(e.target.value)} />
          {searchResults.length > 0 && (
            <ul className='list'>
              {searchResults.map((game) => (
                <li key={game.id}>
                  <Link to={`/productpage/${game.id}`} className='list-item'>{game.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="category-bar">
          <select name="category" id="" onChange={(e) => getCategoryvisegame(e.target.value)}>
            <option value="">all</option>
            {
              catlist.map((e) => {
                return (<option key={e.id} value={e.id}>{e.title}</option>)
              })
            }
          </select>
        </div>
      </div>

      <div className='game-list'>
        {
          currentGames.map((e, i) => {
            return (<div className="cta" key={e.id || i}><Link to={"/productpage/" + e.id}>
              <img src={e.imgurl} alt={e.name} />
              <div className="text">
                <h2>{e.name}</h2>
                <p>{e.desc}</p>
              </div>
              </Link>
            </div>)
          })
        }
        {(games.length < 1) && <Loader />}
      </div>

      {
        (games.length > 1) && <div className='paging'>
          <Pagination totalPosts={games.length} postPerpage={recordsperpage} setCurrentPage={setCurrentpage} currentpage={currentpage} />
        </div>
      }
    </div>
  </>
  )
}

export default ProductList
