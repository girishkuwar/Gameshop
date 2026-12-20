import React, { useEffect, useState } from 'react';
import supabase from '../../config/supabaseclient';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({ customers: 0, products: 0, orders: 0, queries: 0, earnings: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        const loadDashboard = async () => {
            setLoading(true);
            const [customers, products, orders, queries, payments] = await Promise.all([
                supabase.from('users').select('*', { count: 'exact', head: true }),
                supabase.from('games').select('*', { count: 'exact', head: true }),
                supabase.from('orders').select('*', { count: 'exact', head: true }),
                supabase.from('contactus').select('*', { count: 'exact', head: true }),
                supabase.from('payment').select('total'),
            ]);

            if (!active) return;
            const earnings = (payments.data || []).reduce((sum, payment) => sum + (Number(payment.total) || 0), 0);
            setStats({
                customers: customers.count || 0,
                products: products.count || 0,
                orders: orders.count || 0,
                queries: queries.count || 0,
                earnings,
            });
            setLoading(false);
        };

        loadDashboard();
        return () => { active = false; };
    }, []);

    const cards = [
        { to: '/admin/bills', icon: 'fa-solid fa-receipt', label: 'Total earnings', value: `Rs. ${stats.earnings.toLocaleString()}` },
        { to: '/admin/users', icon: 'fa-solid fa-users', label: 'Customers', value: stats.customers },
        { to: '/admin/gamelist', icon: 'fa-solid fa-gamepad', label: 'Products', value: stats.products },
        { to: '/admin/orders', icon: 'fa-solid fa-box', label: 'Orders', value: stats.orders },
    ];

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Store overview and key activity.</p>
                </div>
            </div>
            {loading ? <div className="admin-loading">Loading dashboard…</div> : (
                <div className="dashboard-grid">
                    {cards.map((card) => (
                        <Link className="admin-stat-card" key={card.label} to={card.to}>
                            <div className="admin-stat-icon"><i className={card.icon} aria-hidden="true"></i></div>
                            <div>
                                <span>{card.label}</span>
                                <strong>{card.value}</strong>
                            </div>
                        </Link>
                    ))}
                    <Link className="admin-stat-card" to="/admin/contacted">
                        <div className="admin-stat-icon"><i className="fa-solid fa-envelope" aria-hidden="true"></i></div>
                        <div><span>Customer queries</span><strong>{stats.queries}</strong></div>
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Dashboard;