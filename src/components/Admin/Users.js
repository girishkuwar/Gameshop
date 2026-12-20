import React, { useEffect, useState } from 'react';
import supabase from '../../config/supabaseclient';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('id', { ascending: false });

      setUsers(error ? [] : (data || []));
      setLoading(false);
    };

    fetchUsers();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Customers</h1>
          <p>Registered store accounts.</p>
        </div>
      </div>
      {loading ? (
        <div className="admin-loading">Loading customers…</div>
      ) : (
        <div className="admin-panel admin-table-wrap">
          {users.length ? (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>#{user.id}</td>
                    <td>{user.name || '—'}</td>
                    <td>{user.email || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="admin-empty">No customers found.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Users;
