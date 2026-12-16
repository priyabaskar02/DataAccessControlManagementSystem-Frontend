import React from "react";
import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, RefreshCw, X } from 'lucide-react';
import { datasetApi } from '../services/api';
import { Empty } from './Dashboard';

const blank = { name: '', description: '', source: 'INTERNAL' };
export default function Datasets() {
  const [items,setItems]=useState([]); const [form,setForm]=useState(blank); const [editing,setEditing]=useState(null);
  const [show,setShow]=useState(false); const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  const load=async()=>{try{setError('');setItems(await datasetApi.list());}catch(e){setError(e.response?.data?.message||'Unable to load datasets.');}};
  useEffect(()=>{load();},[]);
  const openNew=()=>{setEditing(null);setForm(blank);setShow(true);};
  const openEdit=item=>{setEditing(item.id||item._id);setForm({name:item.name||'',description:item.description||'',source:item.source||'INTERNAL'});setShow(true);};
  const save=async e=>{e.preventDefault();setBusy(true);setError('');try{if(editing)await datasetApi.update(editing,form);else await datasetApi.create(form);setShow(false);await load();}catch(err){setError(err.response?.data?.message||'Could not save dataset.');}finally{setBusy(false);}};
  const remove=async item=>{if(!window.confirm(`Delete ${item.name||'this dataset'}?`))return;try{await datasetApi.remove(item.id||item._id);await load();}catch(e){setError(e.response?.data?.message||'Delete failed.');}};
  return <div className="page-stack"><div className="welcome-row"><div><h2>Datasets</h2><p>Create and maintain the datasets available in your system.</p></div><div className="toolbar"><button className="icon-button" onClick={load}><RefreshCw size={17}/></button><button className="primary-button compact" onClick={openNew}><Plus size={17}/> New dataset</button></div></div>
    {error&&<div className="error-box">{error}</div>}
    <div className="table-card"><div className="table-head"><b>All datasets</b><span>{items.length} records</span></div>{items.length===0?<Empty text="No datasets found. Create your first dataset."/>:<div className="table-scroll"><table><thead><tr><th>Dataset</th><th>Description</th><th>Source</th><th>Actions</th></tr></thead><tbody>{items.map((it,i)=><tr key={it.id||it._id||i}><td><b>{it.name||it.datasetName}</b></td><td>{it.description||'—'}</td><td><span className="status-tag">{it.source||'INTERNAL'}</span></td><td><div className="row-actions"><button onClick={()=>openEdit(it)} title="Edit"><Pencil size={16}/></button><button className="danger" onClick={()=>remove(it)} title="Delete"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}</div>
    {show&&<div className="modal-backdrop"><form className="modal" onSubmit={save}><div className="modal-title"><div><h3>{editing?'Edit dataset':'Create dataset'}</h3><p>Enter the dataset metadata.</p></div><button type="button" className="icon-button" onClick={()=>setShow(false)}><X size={18}/></button></div><label className="field"><span>Name</span><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label><label className="field"><span>Description</span><textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label className="field"><span>Source</span><select value={form.source} onChange={e=>setForm({...form,source:e.target.value})}><option>INTERNAL</option><option>EXTERNAL</option></select></label><button className="primary-button" disabled={busy}>{busy?'Saving…':'Save dataset'}</button></form></div>}
  </div>;
}