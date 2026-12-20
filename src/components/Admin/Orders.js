import React, { useEffect, useState } from 'react';
import supabase from '../../config/supabaseclient';
import "./admin.css"

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    const getOrders = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('orders').select('*').order('id', { ascending: false });
      const list = error ? [] : (data || []);
      setOrders(list);
      setStatuses(Object.fromEntries(list.map((order) => [order.id, order.status || 'Pending'])));
      setLoading(false);
    };
    getOrders();
  }, []);

  const updateStatus = async (id) => {
    setSavingId(id);
    const status = statuses[id];
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    setSavingId(null);
    if (error) window.alert(error.message);
  };

  return (
    <div className='orders'>
      <div className="admin-page-header">
        <div>
          <h1>Orders</h1>
          <p>Review purchases and update fulfillment status.</p>
        </div>
      </div>
      {loading ? (
        <div className="admin-loading">Loading orders…</div>
      ) : (
        <div className="admin-panel admin-table-wrap">
          {orders.length ? (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Game</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.user || '—'}</td>
                    <td>{order.gamename || '—'}</td>
                    <td>
                      <span className={`admin-status ${(statuses[order.id] || '').toLowerCase()}`}>
                        {statuses[order.id] || 'Pending'}
                      </span>
                    </td>
                    <td>
                      <div className="admin-order-controls">
                        <select
                          value={statuses[order.id] || 'Pending'}
                          onChange={(event) => setStatuses((current) => ({ ...current, [order.id]: event.target.value }))}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Download">Download</option>
                          <option value="Canceled">Canceled</option>
                        </select>
                        <button
                          type="button"
                          disabled={savingId === order.id}
                          onClick={() => updateStatus(order.id)}
                        >
                          {savingId === order.id ? 'Saving…' : 'Save'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="admin-empty">No orders have been placed.</div>
          )}
        </div>
      )}
    </div>
  )
}

export default Orders
