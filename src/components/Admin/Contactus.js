import React, { useEffect, useState } from 'react';
import supabase from '../../config/supabaseclient';
import "./admin.css"

const Contactus = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase.from('contactus').select('*').order('id', { ascending: false });
      setUsers(error ? [] : (data || []));
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-header"><div><h1>Customer queries</h1><p>Messages submitted through the contact form.</p></div></div>
      {loading ? <div className="admin-loading">Loading queries…</div> : users.length ? (
        <div className="admin-query-grid">
          {users.map((item) => (
            <article className="admin-query-card" key={item.id}>
              <h3>{item.name || 'Unknown customer'}</h3>
              <div className="query-email">{item.email || 'No email provided'}</div>
              <h4>{item.subject || 'General inquiry'}</h4>
              <p>{item.msg || 'No message.'}</p>
            </article>
          ))}
        </div>
      ) : <div className="admin-empty admin-panel">No customer queries found.</div>}
    </div>
  );
};

export default Contactus;