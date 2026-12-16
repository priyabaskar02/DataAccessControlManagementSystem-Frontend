import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ShieldCheck, LayoutDashboard, Database, Users, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const admin = user?.role === 'ADMIN';
  const signOut = () => { logout(); navigate('/login'); };
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><ShieldCheck size={21}/></span><span>Access<span className="brand-light">Hub</span></span></div>
      <div className="side-caption">WORKSPACE</div>
      <nav>
        <NavLink to={admin ? '/admin' : '/user'} end className="nav-link"><LayoutDashboard size={18}/> Dashboard</NavLink>
        {admin && <>
          <NavLink to="/admin/datasets" className="nav-link"><Database size={18}/> Datasets</NavLink>
          <NavLink to="/admin/access" className="nav-link"><Users size={18}/> Access control</NavLink>
        </>}
      </nav>
      <div className="sidebar-bottom">
        <div className="profile-mini"><span className="avatar"><UserRound size={17}/></span><span><b>{user?.name || user?.email || 'Account'}</b><small>{user?.role || 'USER'}</small></span></div>
        <button className="logout-button" onClick={signOut}><LogOut size={17}/> Sign out</button>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><span className="eyebrow">DATA ACCESS CONTROL</span><h1>{admin ? 'Admin workspace' : 'My workspace'}</h1></div><span className="role-pill">{user?.role || 'USER'}</span></header>
      <section className="page-content"><Outlet/></section>
    </main>
  </div>;
}