import React, { useEffect, useState } from 'react';
import supabase from '../../config/supabaseclient';
import Loader from '../Loader';
import { useNavigate } from 'react-router-dom';
import "./admin.css"

const Addgame = () => {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [link, setLink] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await supabase.from('category').select('*').order('title');
      setCategories(data || []);
      if (data?.length) setCategory(String(data[0].id));
    };
    fetchCategories();
  }, []);

  const uploadDetails = async (event) => {
    event.preventDefault();
    setError('');
    const numericPrice = Number(price);

    if (!name.trim() || !desc.trim() || !category) {
      setError('Name, description, and category are required.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setError('Enter a valid price.');
      return;
    }

    setLoader(true);
    const { data, error: insertError } = await supabase
      .from('games')
      .insert([{ name: name.trim(), desc: desc.trim(), price: numericPrice, link: link.trim(), cat_id: Number(category) }])
      .select('id')
      .single();

    setLoader(false);
    if (insertError || !data) {
      setError(insertError?.message || 'Unable to create the game.');
      return;
    }
    navigate(`/admin/addgame/uploader/${data.id}`);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div><h1>Add game</h1><p>Create a listing, then upload cover and screenshots.</p></div>
      </div>
      <form className="admin-form admin-panel" onSubmit={uploadDetails}>
        {error && <div className="admin-alert admin-form-field full" role="alert">{error}</div>}
        <div className="admin-form-field full">
          <label htmlFor="game-name">Game name</label>
          <input id="game-name" type="text" placeholder="Enter game name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="admin-form-field full">
          <label htmlFor="game-description">Description</label>
          <textarea id="game-description" placeholder="Describe the game" value={desc} onChange={(event) => setDesc(event.target.value)} />
        </div>
        <div className="admin-form-field">
          <label htmlFor="game-price">Price (Rs.)</label>
          <input id="game-price" type="number" min="0" step="0.01" placeholder="0" value={price} onChange={(event) => setPrice(event.target.value)} />
        </div>
        <div className="admin-form-field">
          <label htmlFor="game-category">Category</label>
          <select id="game-category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Select category</option>
            {categories.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </div>
        <div className="admin-form-field full">
          <label htmlFor="game-link">Download / purchase link</label>
          <input id="game-link" type="text" placeholder="https://" value={link} onChange={(event) => setLink(event.target.value)} />
        </div>
        <div className="admin-form-actions">
          <button className="admin-primary-button" type="submit" disabled={loader}>{loader ? 'Saving...' : 'Continue'}</button>
        </div>
        {loader && <div className="loader-m"><Loader /></div>}
      </form>
    </div>
  );
};

export default Addgame;
