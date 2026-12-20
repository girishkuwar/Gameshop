import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import supabase from '../../config/supabaseclient';

const UpdateGame = () => {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [link, setLink] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [img, setImg] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getGame = async () => {
      const { data, error: fetchError } = await supabase.from('games').select('*').eq('id', id).single();
      if (fetchError || !data) {
        setError('This game could not be found.');
        return;
      }
      setName(data.name || '');
      setDesc(data.desc || '');
      setPrice(data.price ?? '');
      setLink(data.link || '');
      setImageUrl(data.imgurl || '');
    };
    getGame();
  }, [id]);

  const updateDetails = async (event) => {
    event.preventDefault();
    setError('');
    if (!name.trim() || !desc.trim()) {
      setError('Name and description are required.');
      return;
    }
    const numericPrice = Number(price);
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setError('Enter a valid price.');
      return;
    }

    setSaving(true);
    let newImageUrl = imageUrl;

    if (img) {
      const filePath = `public/${id}/cover.jpg`;
      const { error: uploadError } = await supabase.storage.from('gamespics').upload(filePath, img, { upsert: true });
      if (uploadError) {
        setSaving(false);
        setError(uploadError.message);
        return;
      }
      newImageUrl = supabase.storage.from('gamespics').getPublicUrl(filePath).data.publicUrl;
    }

    const { error: updateError } = await supabase
      .from('games')
      .update({ name: name.trim(), desc: desc.trim(), price: numericPrice, link: link.trim(), imgurl: newImageUrl })
      .eq('id', id);

    setSaving(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    navigate('/admin/gamelist');
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header"><div><h1>Edit game</h1><p>Update listing details and cover image.</p></div></div>
      <form className="admin-form admin-panel" onSubmit={updateDetails}>
        {error && <div className="admin-alert admin-form-field full" role="alert">{error}</div>}
        <div className="admin-form-field full">
          <label>Cover</label>
          {imageUrl && <img className="admin-form-preview" src={imageUrl} alt="Current cover" />}
          <input type="file" accept="image/*" onChange={(event) => setImg(event.target.files?.[0] || null)} />
        </div>
        <div className="admin-form-field full"><label htmlFor="edit-name">Game name</label><input id="edit-name" value={name} onChange={(event) => setName(event.target.value)} /></div>
        <div className="admin-form-field full"><label htmlFor="edit-desc">Description</label><textarea id="edit-desc" value={desc} onChange={(event) => setDesc(event.target.value)} /></div>
        <div className="admin-form-field"><label htmlFor="edit-price">Price (Rs.)</label><input id="edit-price" type="number" min="0" step="0.01" value={price} onChange={(event) => setPrice(event.target.value)} /></div>
        <div className="admin-form-field"><label htmlFor="edit-link">Download / purchase link</label><input id="edit-link" value={link} onChange={(event) => setLink(event.target.value)} /></div>
        <div className="admin-form-actions"><button className="admin-secondary-button" type="button" onClick={() => navigate('/admin/gamelist')}>Cancel</button><button className="admin-primary-button" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>
      </form>
    </div>
  );
};

export default UpdateGame;
