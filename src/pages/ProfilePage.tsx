import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { notifyJwtAuthChanged } from '../lib/jwtAuth';
import '../styles/profile-page.css';

const BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
type Profile = { id:string; full_name:string; email:string; phone:string; role:string; status:string; created_at:string; updated_at:string };
const empty:Profile={id:'',full_name:'',email:'',phone:'',role:'',status:'',created_at:'',updated_at:''};

export function ProfilePage() {
  const navigate=useNavigate();
  const [profile,setProfile]=useState<Profile>(empty);
  const [name,setName]=useState(''),[phone,setPhone]=useState('');
  const [csrf,setCsrf]=useState('');
  const [loading,setLoading]=useState(true),[saving,setSaving]=useState(false);
  const [message,setMessage]=useState(''),[error,setError]=useState('');
  useEffect(()=>{let active=true;
    const load=async()=>{
      try{
        const [sessionResp,profileResp]=await Promise.all([
          fetch(`${BASE}/react/api/auth/session`,{credentials:'include',cache:'no-store'}),
          fetch(`${BASE}/react/api/profile`,{credentials:'include',cache:'no-store'})]);
        if(profileResp.status===401){navigate('/react/login?next=/profile',{replace:true});return;}
        const session=await sessionResp.json();const result=await profileResp.json();
        if(!profileResp.ok||!result.success)throw new Error(result.message||'Unable to load profile');
        if(!active)return;
        setCsrf(session.csrf_token||'');setProfile(result.profile);setName(result.profile.full_name||'');setPhone(result.profile.phone||'');
      }catch(err){if(active)setError(err instanceof Error?err.message:'Unable to load your profile');}
      finally{if(active)setLoading(false)}
    };void load();return()=>{active=false};
  },[navigate]);
  const save=async(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();setSaving(true);setError('');setMessage('');
    try{
      const response=await fetch(`${BASE}/react/api/profile`,{method:'POST',credentials:'include',
        headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},
        body:JSON.stringify({full_name:name.trim(),phone:phone.trim(),csrf_token:csrf})});
      const data=await response.json();
      if(!response.ok||!data.success)throw new Error(data.message||'Unable to update profile');
      setProfile(data.profile);setMessage('Your profile was updated successfully.');
      notifyJwtAuthChanged();
    }catch(err){setError(err instanceof Error?err.message:'Unable to save profile');}
    finally{setSaving(false)}
  };
  return <main className="rudra-profile-page"><div className="rudra-profile-heading"><span>MY ACCOUNT</span><h1>My Profile</h1><p>Manage your contact details and account information securely.</p></div>
    <div className="rudra-profile-grid">
      <section className="rudra-profile-card"><div className="rudra-profile-card-title"><h2>Personal information</h2><span>Editable</span></div>
        {loading?<p>Loading your profile…</p>:<form onSubmit={save} className="rudra-profile-form">
          <label htmlFor="profile-name">Full name<input id="profile-name" value={name} required minLength={2} maxLength={100} autoComplete="name" onChange={e=>setName(e.target.value)}/></label>
          <label htmlFor="profile-phone">Phone number<input id="profile-phone" value={phone} autoComplete="tel" placeholder="Your contact number" maxLength={22} onChange={e=>setPhone(e.target.value)}/></label>
          <label htmlFor="profile-email">Verified email address<input id="profile-email" type="email" value={profile.email} readOnly/><small>This is your OTP login identity and cannot be changed here.</small></label>
          <div className="rudra-profile-feedback" aria-live="polite">{message&&<p className="success">{message}</p>}{error&&<p className="error" role="alert">{error}</p>}</div>
          <button type="submit" disabled={saving}>{saving?'Saving…':'Save Profile Changes'}</button>
        </form>}
      </section>
      <aside className="rudra-profile-card rudra-profile-side"><div className="rudra-profile-avatar" aria-hidden="true">{(profile.full_name||'?').slice(0,1).toUpperCase()}</div>
        <h2>{profile.full_name||'Your account'}</h2><p>{profile.email}</p>
        <div className="rudra-profile-account"><span>Account type</span><strong>{profile.role==='admin'?'Store administrator':'Customer'}</strong></div>
        <div className="rudra-profile-account"><span>Account status</span><strong>{profile.status||'Active'}</strong></div>
        <nav aria-label="Profile quick links" className="rudra-profile-quicklinks">
          {profile.role==='admin'?<><Link to="/admin">Admin dashboard</Link><Link to="/admin/orders">Manage orders</Link></>:<><Link to="/orders">My orders</Link><Link to="/addresses">Saved addresses</Link><Link to="/support/tickets">Help & support</Link></>}
        </nav>
      </aside>
    </div>
  </main>;
}
