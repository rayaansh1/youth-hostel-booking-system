import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../data/rooms';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({ totalBookings: 0, confirmedBookings: 0, pendingBookings: 0, totalUsers: 0, totalRevenue: 0, recentBookings: [] });
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('yha_user') || '{}');
  const token = localStorage.getItem('yha_token');

  useEffect(() => {
    if (!token || user.role !== 'admin') { navigate('/login'); return; }
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [statsRes, bookingsRes] = await Promise.all([
        fetch('/api/admin/stats', { headers }),
        fetch('/api/admin/bookings', { headers }),
      ]);
      if (statsRes.ok) setStats(await statsRes.json());
      if (bookingsRes.ok) setBookings(await bookingsRes.json());
    } catch (err) {
      console.log('Using demo data');
      setStats({ totalBookings: 24, confirmedBookings: 18, pendingBookings: 4, totalUsers: 31, totalRevenue: 48500, recentBookings: [] });
      setBookings([
        { _id: '1', bookingId: 'YHA123456', guestName: 'Rahul Sharma', guestEmail: 'rahul@gmail.com', guestPhone: '9876543210', roomName: 'Delux Room', checkIn: '2026-03-15', checkOut: '2026-03-17', totalAmount: 2200, status: 'confirmed' },
        { _id: '2', bookingId: 'YHA789012', guestName: 'Priya Singh', guestEmail: 'priya@gmail.com', guestPhone: '9876543211', roomName: 'AC Room', checkIn: '2026-03-18', checkOut: '2026-03-19', totalAmount: 900, status: 'pending' },
        { _id: '3', bookingId: 'YHA345678', guestName: 'Amit Kumar', guestEmail: 'amit@gmail.com', guestPhone: '9876543212', roomName: 'Dormitory', checkIn: '2026-03-20', checkOut: '2026-03-22', totalAmount: 600, status: 'confirmed' },
      ]);
    }
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    try {
      await fetch(`/api/bookings/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ status }) });
      setBookings(bookings.map(b => b._id === id ? { ...b, status } : b));
    } catch (err) { setBookings(bookings.map(b => b._id === id ? { ...b, status } : b)); }
  };

  const statusColor = { confirmed: '#138808', pending: '#B26A00', cancelled: '#C62828', completed: '#1D5FD1' };
  const statusBg = { confirmed: '#E7F5E4', pending: '#FFF3DC', cancelled: '#FDECEC', completed: '#EAF1FB' };

  const statCards = [
    { label: 'Total Bookings', val: stats.totalBookings, icon: '📋', color: '#0B2A5B' },
    { label: 'Confirmed', val: stats.confirmedBookings, icon: '✅', color: '#138808' },
    { label: 'Pending', val: stats.pendingBookings, icon: '⏳', color: '#B26A00' },
    { label: 'Total Guests', val: stats.totalUsers, icon: '👥', color: '#1D5FD1' },
    { label: 'Total Revenue', val: `₹${Number(stats.totalRevenue).toLocaleString()}`, icon: '💰', color: '#0B2A5B' },
  ];

  const th = { padding: '14px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--navy)', whiteSpace: 'nowrap' };
  const td = { padding: '14px 16px', fontSize: 13, color: 'var(--text)' };

  return (
    <div className="v2" style={{ minHeight: '100vh', background: 'var(--bg-soft)' }}>
      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid var(--line)', padding: 'calc(var(--nav-h) + 24px) 0 0' }}>
        <div className="container" style={{ maxWidth: 1400 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 24 }}>
            <div>
              <span className="eyebrow">Admin Panel</span>
              <h1 style={{ font: '800 clamp(1.5rem, 4vw, 2rem) var(--display)', color: 'var(--navy)', letterSpacing: '-0.02em', marginTop: 6 }}>Youth Hostel Dashboard</h1>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 14, color: 'var(--muted)' }}>Welcome, {user.name || 'Admin'}</span>
              <button type="button" onClick={fetchData} className="btn btn-outline">↻ Refresh</button>
            </div>
          </div>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 0 }}>
            {['overview', 'bookings'].map(t => (
              <button key={t} type="button" onClick={() => setTab(t)} style={{ padding: '12px 24px', background: 'transparent', border: 'none', borderBottom: tab === t ? '3px solid var(--navy)' : '3px solid transparent', color: tab === t ? 'var(--navy)' : 'var(--muted)', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontWeight: 700 }}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 1400, padding: '32px 16px 64px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 80 }}>
            <div style={{ width: 48, height: 48, border: '3px solid var(--sky-2)', borderTop: '3px solid var(--navy)', borderRadius: '50%', margin: '0 auto 16px', animation: 'spin 1s linear infinite' }} />
            <p style={{ color: 'var(--muted)' }}>Loading dashboard...</p>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        ) : (
          <>
            {tab === 'overview' && (
              <>
                {/* Stat Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 20, marginBottom: 32 }}>
                  {statCards.map(s => (
                    <div key={s.label} className="panel" style={{ borderTop: `3px solid ${s.color}`, padding: '22px 24px', marginTop: 0 }}>
                      <div style={{ fontSize: 26, marginBottom: 10 }}>{s.icon}</div>
                      <div style={{ font: '800 28px var(--display)', color: s.color, marginBottom: 4 }}>{s.val}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="panel">
                  <h2>Quick Actions</h2>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    {[
                      { label: '📋 View All Bookings', action: () => setTab('bookings') },
                      { label: '💬 WhatsApp Owner', action: () => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank') },
                      { label: '🏠 View Website', action: () => window.open('/', '_blank') },
                    ].map(a => (
                      <button key={a.label} type="button" onClick={a.action} className="btn btn-soft">{a.label}</button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {tab === 'bookings' && (
              <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '22px 24px', borderBottom: '1px solid var(--line)' }}>
                  <h2 style={{ margin: 0 }}>All Bookings ({bookings.length})</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 860 }}>
                    <thead>
                      <tr style={{ background: 'var(--sky)', borderBottom: '1px solid var(--sky-2)' }}>
                        {['Booking ID', 'Guest', 'Room', 'Check-in', 'Check-out', 'Amount', 'Status', 'Actions'].map(h => (
                          <th key={h} style={th}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((b, i) => (
                        <tr key={b._id} style={{ borderBottom: '1px solid var(--line)', background: i % 2 === 0 ? '#fff' : 'var(--bg-soft)' }}>
                          <td style={{ ...td, color: 'var(--navy)', fontFamily: 'monospace', fontWeight: 700 }}>{b.bookingId}</td>
                          <td style={td}>
                            <div style={{ fontSize: 14, color: 'var(--text)', fontWeight: 600 }}>{b.guestName}</div>
                            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{b.guestPhone}</div>
                          </td>
                          <td style={td}>{b.roomName}</td>
                          <td style={td}>{b.checkIn ? new Date(b.checkIn).toLocaleDateString() : b.checkIn}</td>
                          <td style={td}>{b.checkOut ? new Date(b.checkOut).toLocaleDateString() : b.checkOut}</td>
                          <td style={{ ...td, fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>₹{Number(b.totalAmount).toLocaleString()}</td>
                          <td style={td}>
                            <span style={{ padding: '4px 12px', borderRadius: 50, fontSize: 11, fontWeight: 700, background: statusBg[b.status] || 'var(--bg-soft)', color: statusColor[b.status] || 'var(--muted)' }}>
                              {b.status?.toUpperCase()}
                            </span>
                          </td>
                          <td style={td}>
                            <div style={{ display: 'flex', gap: 6 }}>
                              {b.status === 'pending' && (
                                <button type="button" onClick={() => updateStatus(b._id, 'confirmed')} style={{ padding: '6px 12px', background: 'var(--green-bg)', border: '1px solid #BFE3BA', color: 'var(--green)', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>Confirm</button>
                              )}
                              <button type="button" onClick={() => { const msg = `Booking ${b.bookingId} - ${b.guestName} - ${b.roomName}`; window.open(`https://wa.me/${b.guestPhone?.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`, '_blank'); }} style={{ padding: '6px 12px', background: '#E8F8EE', border: '1px solid #B8E6C8', color: '#1A8F47', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>WA</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {bookings.length === 0 && (
                    <div style={{ padding: '60px 16px', textAlign: 'center', color: 'var(--muted)' }}>
                      <div style={{ fontSize: 40, marginBottom: 16 }}>📋</div>
                      <p>No bookings yet</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
