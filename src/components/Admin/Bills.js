import React, { useEffect, useState } from 'react';
import supabase from '../../config/supabaseclient';

const Bills = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPayments = async () => {
      const { data, error } = await supabase.from('payment').select('*').order('id', { ascending: false });
      setPayments(error ? [] : (data || []));
      setLoading(false);
    };
    getPayments();
  }, []);

  const total = payments.reduce((sum, payment) => sum + (Number(payment.total) || 0), 0);

  return (
    <div className="admin-page">
      <div className="admin-page-header"><div><h1>Payments</h1><p>Transaction records and revenue.</p></div></div>
      {loading ? <div className="admin-loading">Loading payments…</div> : (
        <>
          <div className="admin-panel admin-table-wrap" style={{ marginBottom: 16 }}>
            {payments.length ? (
              <table className="admin-table">
                <thead><tr><th>Payment ID</th><th>Total</th><th>Mode</th><th>Quantity</th><th>Customer ID</th></tr></thead>
                <tbody>{payments.map((payment) => <tr key={payment.id}><td>#{payment.id}</td><td>Rs. {Number(payment.total || 0).toLocaleString()}</td><td>{payment.payment_mode || '—'}</td><td>{payment.quantity || 0}</td><td>#{payment.customer_id || '—'}</td></tr>)}</tbody>
              </table>
            ) : <div className="admin-empty">No payment records found.</div>}
          </div>
          <div className="admin-stat-card" style={{ minHeight: 110, width: 220 }}><div className="admin-stat-icon"><i className="fa-solid fa-coins"></i></div><div><span>Total revenue</span><strong>Rs. {total.toLocaleString()}</strong></div></div>
        </>
      )}
    </div>
  );
};

export default Bills;