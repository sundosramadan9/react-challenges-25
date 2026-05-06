import React, { useState, useMemo, useRef, useEffect } from 'react';

// --- Styles declared outside to keep the component clean ---
const boxStyle = { border: '2px solid #2c3e50', padding: '20px', margin: '15px 0', borderRadius: '10px', background: '#fff' };
const btnStyle = { padding: '8px 15px', cursor: 'pointer', background: '#3498db', color: 'white', border: 'none', borderRadius: '5px', margin: '5px' };

function App() {
  // 1) Derived State: Total Price
  const [cart] = useState([{ id: 1, name: 'Laptop', price: 1000, qty: 1 }, { id: 2, name: 'Mouse', price: 50, qty: 2 }]);
  const total = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.qty), 0), [cart]);

  // 2) Controlled vs Uncontrolled
  const [controlledVal, setControlledVal] = useState("");
  const uncontrolledRef = useRef();

  // 3) Debounced Search
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    const handler = setTimeout(() => { 
      if (searchTerm) console.log("Searching API for:", searchTerm); 
    }, 400);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // 4) Counter with Step
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  // 6) Accordion (FAQ)
  const [openId, setOpenId] = useState(null);

  // 7) Multi-step Form
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '' });

  // 8) Dynamic Fields (Skills)
  const [skills, setSkills] = useState([{ id: Date.now(), val: '' }]);

  // 9) Password Strength
  const [password, setPassword] = useState("");
  const pwScore = useMemo(() => {
    let s = 0;
    if (password.length > 6) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  }, [password]);

  // 10) Toast System
  const [toasts, setToasts] = useState([]);
  const addToast = (msg) => {
    const id = Date.now();
    setToasts([...toasts, { id, msg }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // 12) Dark Mode
  const [isDark, setIsDark] = useState(localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    document.body.className = isDark ? 'dark-mode' : '';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // 13) Dependencies Trap (User Fetch)
  const [userId, setUserId] = useState(1);
  useEffect(() => {
    console.log("Fetching data for User ID:", userId);
  }, [userId]);

  // 15) Skeleton Loader
  const [loading, setLoading] = useState(true);
  useEffect(() => { 
    const t = setTimeout(() => setLoading(false), 2000); 
    return () => clearTimeout(t);
  }, []);

  // 17) Keyboard Shortcut (Ctrl + K)
  const searchInputRef = useRef();
  useEffect(() => {
    const handleKey = (e) => { 
      if (e.ctrlKey && e.key === 'k') { 
        e.preventDefault(); 
        searchInputRef.current?.focus(); 
      } 
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // 25) File Preview
  const [preview, setPreview] = useState(null);

  return (
    <div style={{ padding: '20px', maxWidth: '850px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center' }}>React Intermediate Challenges (1-25)</h1>

      {/* Logic & State Challenges */}
      <div style={boxStyle}>
        <h3>1) Total Cart Value: ${total}</h3>
        <hr />
        <h3>2) Inputs:</h3>
        <input value={controlledVal} onChange={e => setControlledVal(e.target.value)} placeholder="Controlled" />
        <input ref={uncontrolledRef} placeholder="Uncontrolled" />
        <button style={btnStyle} onClick={() => alert(uncontrolledRef.current.value)}>Read Ref</button>
        <hr />
        <h3>3) Debounce Search:</h3>
        <input onChange={e => setSearchTerm(e.target.value)} placeholder="Type to search..." />
        <hr />
        <h3>4) Counter: {count}</h3>
        <input type="number" value={step} onChange={e => setStep(Number(e.target.value))} style={{ width: '50px' }} />
        <button style={btnStyle} onClick={() => setCount(c => c + step)}>Increment</button>
      </div>

      {/* UI & Form Challenges */}
      <div style={boxStyle}>
        <h3>6) FAQ Accordion:</h3>
        <button style={btnStyle} onClick={() => setOpenId(openId === 1 ? null : 1)}>Toggle Answer</button>
        {openId === 1 && <p style={{ background: '#eee', padding: '10px' }}>Answer revealed!</p>}
        <hr />
        <h3>7) Multi-step Form (Step {formStep}):</h3>
        {formStep === 1 ? (
          <input placeholder="Name" onChange={e => setFormData({ ...formData, name: e.target.value })} />
        ) : (
          <input placeholder="Email" onChange={e => setFormData({ ...formData, email: e.target.value })} />
        )}
        <button style={btnStyle} onClick={() => setFormStep(formStep === 1 ? 2 : 1)}>Next/Back</button>
        <hr />
        <h3>8) Dynamic Skills:</h3>
        {skills.map(s => <div key={s.id}><input placeholder="Skill..." /></div>)}
        <button style={btnStyle} onClick={() => setSkills([...skills, { id: Date.now(), val: '' }])}>+ Add Skill</button>
      </div>

      {/* Security & Utilities */}
      <div style={boxStyle}>
        <h3>9) Password Strength: {pwScore === 3 ? "Strong" : "Weak"}</h3>
        <input type="password" onChange={e => setPassword(e.target.value)} />
        <hr />
        <h3>10, 11, 12) Utilities:</h3>
        <button style={btnStyle} onClick={() => addToast("Successfully Copied!")}>Toast & Copy</button>
        <button style={btnStyle} onClick={() => setIsDark(!isDark)}>Toggle Dark Mode</button>
        <hr />
        <h3>13) Current User ID: {userId}</h3>
        <button style={btnStyle} onClick={() => setUserId(u => u + 1)}>Switch User</button>
      </div>

      {/* Advanced Features */}
      <div style={boxStyle}>
        <h3>15) Status:</h3>
        {loading ? <p>Loading Skeleton...</p> : <p>✅ Content Loaded</p>}
        <hr />
        <h3>17) Focus Shortcut:</h3>
        <input ref={searchInputRef} placeholder="Press Ctrl + K to focus" style={{ width: '100%' }} />
        <hr />
        <h3>25) File Preview:</h3>
        <input type="file" onChange={e => setPreview(URL.createObjectURL(e.target.files[0]))} />
        {preview && <img src={preview} alt="preview" width="100" style={{ display: 'block', marginTop: '10px' }} />}
      </div>

      {/* Notification Display */}
      <div style={{ position: 'fixed', bottom: 20, right: 20 }}>
        {toasts.map(t => (
          <div key={t.id} style={{ background: '#333', color: '#fff', padding: '10px', marginTop: '5px', borderRadius: '5px' }}>
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;