import React, { useEffect, useState } from 'react'
import supabase from '../../config/supabaseclient'
import { Link, useLocation } from 'react-router-dom';
import "./category.css"

const Category = () => {
    const { state } = useLocation();
    const { id, img ,title } = state;
    const [games, setGames] = useState([]);

    useEffect(() => {
        const getCateGames = async () => {
            const { data, error } = await supabase
                .from('category')
                .select('*,games(*)')
                .eq('id', id)

            if (data) {
                setGames(data[0].games);
                console.log(games);
            } else {
                console.log(error);
            }
        }
        window.scrollTo(0,0);
        getCateGames();

    }, [])

    return (
        <div>
            <div className="banner">
                <div className="emptyspace"></div>
                <img src={img} alt="" />
                <h1>{title}</h1>
            </div>
            <div className="game-list cat-game-list">
                {
                    games.map((e) => {
                        return (
                            <div className="cta" key={e.id}>
                                <Link to={`/productpage/${e.id}`}>
                                    <img src={e.imgurl} alt={e.name} />
                                    <div className="text">
                                        <h2>{e.name}</h2>
                                        <p>{e.desc}</p>
                                    </div>
                                </Link>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Category