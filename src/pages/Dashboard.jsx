import React from 'react';
import { useEffect, useState } from 'react';
import { Database, ShieldCheck, Users, ArrowUpRight, RefreshCw } from 'lucide-react';
import { datasetApi, accessApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const admin = user?.role === 'ADMIN';
  const [datasets, setDatasets] = useState([]);
  const [mappings, setMappings] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const load = async () => {
    setLoading(true); setError('');
    try {
      const ds = await datasetApi.list(); setDatasets(ds);
      if (admin) setMappings(await accessApi.list());
    } catch (e) { setError(e.response?.data?.message || 'Could not load dashboard data.'); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  return <div className="page-stack">
    <div className="welcome-row"><div><h2>{admin ? 'Good to see you, Admin' : 'Welcome to your workspace'}</h2><p>{admin ? 'Manage datasets and control who can access them.' : 'Here are the datasets shared with your account.'}</p></div><button className="icon-button" onClick={load} title="Refresh"><RefreshCw size={17}/></button></div>
    {error && <div className="error-box">{error}</div>}
    <div className="stats-grid">
      <Stat icon={<Database/>} label={admin ? 'Total datasets' : 'Assigned datasets'} value={loading ? '—' : datasets.length} tone="blue"/>
      {admin && <Stat icon={<Users/>} label="Access mappings" value={loading ? '—' : mappings.length} tone="purple"/>}
      <Stat icon={<ShieldCheck/>} label="Your role" value={user?.role || 'USER'} tone="green"/>
    </div>
    <div className="section-heading"><div><h3>{admin ? 'Quick actions' : 'Your datasets'}</h3><p>{admin ? 'Common tasks for your workspace.' : 'Only datasets returned as assigned by your backend are shown.'}</p></div></div>
    {admin ? <div className="action-grid"><Link className="action-card" to="/admin/datasets"><span className="action-icon"><Database/></span><b>Manage datasets</b><small>Create, edit and remove dataset records.</small><ArrowUpRight className="action-arrow"/></Link><Link className="action-card" to="/admin/access"><span className="action-icon purple"><Users/></span><b>Manage access</b><small>Assign or revoke dataset permissions.</small><ArrowUpRight className="action-arrow"/></Link></div> :
      <div className="dataset-grid">{datasets.map((d,i)=><DatasetCard key={d.id || d._id || i} item={d}/>)}
      {!loading && datasets.length === 0 && <Empty text="No assigned datasets were returned for your account."/>}</div>}
  </div>;
}
function Stat({icon,label,value,tone}) { return <div className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><small>{label}</small><strong>{value}</strong></div></div>; }
export function DatasetCard({item}) { return <article className="dataset-card"><div className="dataset-card-top"><span className="dataset-icon"><Database size={19}/></span><span className="status-tag">Available</span></div><h4>{item.name || item.datasetName || 'Untitled dataset'}</h4><p>{item.description || 'No description provided.'}</p><div className="dataset-meta">{item.source || item.category || 'DATASET'} <span>READ ACCESS</span></div></article>; }
export function Empty({text}) { return <div className="empty-state"><Database size={26}/><p>{text}</p></div>; }