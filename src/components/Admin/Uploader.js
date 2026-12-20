import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import supabase from '../../config/supabaseclient';

const Uploader = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [cover, setCover] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const getGame = async () => {
      const { data } = await supabase.from('games').select('name').eq('id', id).single();
      setName(data?.name || `Game #${id}`);
      setLoading(false);
    };
    getGame();
  }, [id]);

  const uploadData = async (event) => {
    event.preventDefault();
    setError('');
    if (!cover) {
      setError('Choose a cover image before uploading.');
      return;
    }

    setUploading(true);
    const coverPath = `public/${id}/cover.jpg`;
    const { error: coverError } = await supabase.storage.from('gamespics').upload(coverPath, cover, { upsert: true, contentType: cover.type });
    if (coverError) {
      setUploading(false);
      setError(coverError.message);
      return;
    }

    const coverUrl = supabase.storage.from('gamespics').getPublicUrl(coverPath).data.publicUrl;
    for (let index = 0; index < screenshots.length; index += 1) {
      const file = screenshots[index];
      const extension = file.name.includes('.') ? file.name.split('.').pop() : 'jpg';
      const screenshotPath = `public/${id}/shot-${index}-${Date.now()}.${extension}`;
      await supabase.storage.from('gamespics').upload(screenshotPath, file, { upsert: true, contentType: file.type });
    }

    const { error: updateError } = await supabase.from('games').update({ imgurl: coverUrl }).eq('id', id);
    setUploading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    navigate('/admin/gamelist');
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header"><div><h1>Upload media</h1><p>{loading ? 'Loading game…' : name}</p></div></div>
      <form className="admin-form admin-panel" onSubmit={uploadData}>
        {error && <div className="admin-alert admin-form-field full" role="alert">{error}</div>}
        <div className="admin-form-field full"><label htmlFor="cover-file">Cover image</label><input id="cover-file" type="file" accept="image/*" onChange={(event) => setCover(event.target.files?.[0] || null)} /></div>
        <div className="admin-form-field full"><label htmlFor="screenshots-file">Screenshots</label><input id="screenshots-file" type="file" accept="image/*" multiple onChange={(event) => setScreenshots(Array.from(event.target.files || []))} /></div>
        <div className="admin-form-actions"><button className="admin-secondary-button" type="button" onClick={() => navigate('/admin/gamelist')}>Skip</button><button className="admin-primary-button" type="submit" disabled={uploading}>{uploading ? 'Uploading…' : 'Upload media'}</button></div>
      </form>
    </div>
  );
};

export default Uploader;