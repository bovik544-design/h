import React, { useState, useEffect } from 'react';
import { initializeApp } from "firebase/app";
import { getFirestore, doc, collection, setDoc, updateDoc, onSnapshot } from "firebase/firestore";

// 1. Firebase Initialization inside the same playground file
const firebaseConfig = {
    apiKey: "AIzaSyCWewRvhTke1hhtPAxc9e2MQMvhwLULiXY",
    authDomain: "badhobingo.firebaseapp.com",
    projectId: "badhobingo",
    storageBucket: "badhobingo.firebasestorage.app",
    messagingSenderId: "685784659062",
    appId: "1:685784659062:web:003f6c8ed5858ebe319b57",
    measurementId: "G-VDRTY08FJE"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const ADMIN_SECRET_PASSPHRASE = "BadhoSecret2026";
const LOTTERY_ID = "active_lottery";

export default function App() {
  // Navigation & Auth States
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Database States
  const [lottery, setLottery] = useState({
    title: "Hanga ammaatti carraan hin banamne",
    description: "Ibsi carraa dhiyeenyatti ni argama.",
    status: "idle",
    videoUrl: "",
    winners: []
  });
  const [tickets, setTickets] = useState([]);
  const [pendingTickets, setPendingTickets] = useState([]);

  // Form Inputs
  const [formTitle, setFormTitle] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formMaxNum, setFormMaxNum] = useState("");
  const [videoInput, setVideoInput] = useState("");
  const [winnerInput, setWinnerInput] = useState("");
  const [txRefInput, setTxRefInput] = useState("");

  // Modal State
  const [selectedTicketNum, setSelectedTicketNum] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sync with Firestore in real-time
  useEffect(() => {
    const unsubLottery = onSnapshot(doc(db, "lotteries", LOTTERY_ID), (docSnap) => {
      if (docSnap.exists()) {
        setLottery(docSnap.data());
      }
    });

    const unsubTickets = onSnapshot(collection(db, `lotteries/${LOTTERY_ID}/tickets`), (snapshot) => {
      const ticketsList = [];
      const pendingList = [];
      
      snapshot.forEach((doc) => {
        const data = doc.data();
        const ticketItem = { id: doc.id, ...data };
        ticketsList.push(ticketItem);
        
        if (data.status === "Gaafachaa jira") {
          pendingList.push(ticketItem);
        }
      });

      ticketsList.sort((a, b) => Number(a.id) - Number(b.id));
      setTickets(ticketsList);
      setPendingTickets(pendingList);

      const total = ticketsList.length;
      const taken = ticketsList.filter(t => t.status === "Qabameera").length;
      if (total > 0 && taken === total && lottery.status === "active") {
        updateDoc(doc(db, "lotteries", LOTTERY_ID), { status: "completed" });
      }
    });

    return () => {
      unsubLottery();
      unsubTickets();
    };
  }, [lottery.status]);

  const handleViewSwitch = (targetMode) => {
    if (targetMode === 'admin' && !isAdminAuthenticated) {
      const passwordInput = prompt("Maaloo furee seensa Admin galchi (Please enter Admin Password):");
      if (passwordInput === ADMIN_SECRET_PASSPHRASE) {
        setIsAdminAuthenticated(true);
        setIsAdminMode(true);
      } else {
        alert("Fureen seensa sirrii miti! (Incorrect Password!)");
      }
    } else {
      setIsAdminMode(targetMode === 'admin');
    }
  };

  const handleCreateLottery = async (e) => {
    e.preventDefault();
    const maxNum = parseInt(formMaxNum);
    if (!formTitle || !formDesc || !maxNum) return;

    try {
      await setDoc(doc(db, "lotteries", LOTTERY_ID), {
        title: formTitle,
        description: formDesc,
        totalNumbers: maxNum,
        status: "active",
        winners: [],
        videoUrl: ""
      });

      for (let i = 1; i <= maxNum; i++) {
        await setDoc(doc(db, `lotteries/${LOTTERY_ID}/tickets`, String(i)), {
          status: "Qabadhu",
          userId: null,
          txReference: ""
        });
      }
      alert("Carraan Haaraya Maxxanfameera!");
      setIsAdminMode(false);
    } catch (err) {
      console.error(err);
      alert("Error setting up backend structures.");
    }
  };

  const handleOpenModal = (num) => {
    setSelectedTicketNum(num);
    setIsModalOpen(true);
  };

  const handleSubmitPayment = async () => {
    if (!txRefInput.trim()) {
      alert("Maaloo Lakk. Dabarsaa (Transaction Reference Number) galchi!");
      return;
    }

    try {
      await updateDoc(doc(db, `lotteries/${LOTTERY_ID}/tickets`, String(selectedTicketNum)), {
        status: "Gaafachaa jira",
        txReference: txRefInput.trim(),
        updatedAt: new Date()
      });
      alert("Kaffaltiin keessan dhiyaateera. Hanga admin mirkaneessutti eegaa!");
      setIsModalOpen(false);
      setTxRefInput("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerifyTicket = async (ticketId, isApproved) => {
    const ticketRef = doc(db, `lotteries/${LOTTERY_ID}/tickets`, String(ticketId));
    try {
      if (isApproved) {
        await updateDoc(ticketRef, { status: "Qabameera" });
      } else {
        await updateDoc(ticketRef, {
          status: "Qabadhu",
          txReference: ""
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateVideo = async () => {
    try {
      await updateDoc(doc(db, "lotteries", LOTTERY_ID), { videoUrl: videoInput });
      alert("Viidiyoon Maxxanfameera!");
      setVideoInput("");
    } catch (e) { console.error(e); }
  };

  const handleAddWinner = async () => {
    if (!winnerInput.trim()) return;
    try {
      const updatedWinners = [...(lottery.winners || []), winnerInput];
      await updateDoc(doc(db, "lotteries", LOTTERY_ID), {
        winners: updatedWinners,
        status: "drawn"
      });
      winnerInput("");
      alert("Mo'ataa galmeeffameera!");
    } catch (e) { console.error(e); }
  };

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', padding: '1.5rem', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ color: '#f59e0b', fontSize: '1.875rem', fontWeight: 'bold', margin: 0 }}>BADHO BINGO 🔥</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: '0.25rem 0 0 0' }}>Milkaa'ina Keessan Carraan Mirkaneessa!</p>
        </div>
        <div>
          {isAdminMode ? (
            <button onClick={() => handleViewSwitch('user')} style={{ backgroundColor: '#d97706', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', fontWeight: 'bold', cursor: 'pointer' }}>User View</button>
          ) : (
            <button onClick={() => handleViewSwitch('admin')} style={{ backgroundColor: '#334155', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', fontWeight: 'bold', cursor: 'pointer' }}>Admin Panel</button>
          )}
        </div>
      </header>

      <main>
        {isAdminMode && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ backgroundColor: '#1e293b', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #334155' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#e2e8f0', marginTop: 0, marginBottom: '1rem' }}>Uummata Carraa Haaraya (Create New Lottery)</h2>
              <form onSubmit={handleCreateLottery} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Mata Duree (Title)</label>
                  <input type="text" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} style={{ width: '100%', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem', padding: '0.5rem', color: '#fff', boxSizing: 'border-box' }} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Ibsa Carraa (Description)</label>
                  <textarea rows="3" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} style={{ width: '100%', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem', padding: '0.5rem', color: '#fff', boxSizing: 'border-box' }} required></textarea>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Baay'ina Lakkoofsotaa (Total Numbers)</label>
                  <input type="number" min="1" value={formMaxNum} onChange={(e) => setFormMaxNum(e.target.value)} style={{ width: '100%', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem', padding: '0.5rem', color: '#fff', boxSizing: 'border-box' }} required />
                </div>
                <button type="submit" style={{ backgroundColor: '#059669', color: '#fff', border: 'none', padding: '0.75rem', borderRadius: '0.25rem', fontWeight: 'bold', cursor: 'pointer' }}>Maxxansi / Post Lottery</button>
              </form>
            </div>

            <div style={{ backgroundColor: '#1e293b', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #334155' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#f59e0b', marginTop: 0, marginBottom: '1rem' }}>Mirkaneessa Kaffaltii (Pending Approvals)</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {pendingTickets.length === 0 ? (
                  <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: 0 }}>Kaffaltiin eegamaa jiru hin jiru...</p>
                ) : (
                  pendingTickets.map(ticket => (
                    <div key={ticket.id} style={{ backgroundColor: '#0f172a', padding: '1rem', borderRadius: '0.25rem', border: '1px solid rgba(245,158,11,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ color: '#f59e0b', fontWeight: 'bold', margin: 0 }}>Lakkoofsa Carraa: {ticket.id}</p>
                        <p style={{ fontSize: '0.875rem', margin: '0.25rem 0 0 0' }}>Ref No: <span style={{ fontFamily: 'monospace', backgroundColor: '#1e293b', padding: '0.125rem 0.25rem', borderRadius: '0.25rem' }}>{ticket.txReference}</span></p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => handleVerifyTicket(ticket.id, true)} style={{ backgroundColor: '#059669', color: '#fff', border: 'none', padding: '0.375rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Mirkaneessi</button>
                        <button onClick={() => handleVerifyTicket(ticket.id, false)} style={{ backgroundColor: '#e11d48', color: '#fff', border: 'none', padding: '0.375rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Kansali</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {!isAdminMode && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ background: 'linear-gradient(to right, #1e293b, #0f172a)', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid rgba(245,158,11,0.3)' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>{lottery.title}</h2>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', margin: '0.5rem 0 0 0' }}>{lottery.description}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))', gap: '0.75rem' }}>
              {tickets.map(ticket => {
                let bg = '#059669';
                let cursor = 'pointer';
                let action = () => handleOpenModal(ticket.id);

                if (ticket.status === "Gaafachaa jira") {
                  bg = '#d97706';
                  cursor = 'not-allowed';
                  action = null;
                } else if (ticket.status === "Qabameera") {
                  bg = '#e11d48';
                  cursor = 'not-allowed';
                  action = null;
                }

                return (
                  <button key={ticket.id} onClick={action} style={{ backgroundColor: bg, color: '#fff', border: 'none', padding: '1rem 0.5rem', fontWeight: 'bold', textAlign: 'center', borderRadius: '0.5rem', cursor: cursor, transition: 'transform 0.1s' }}>
                    {ticket.id}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifycenter: 'center', padding: '1rem', zIndex: 50 }}>
          <div style={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '0.75rem', maxWidth: '400px', width: '100%', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', margin: 'auto' }}>
            <h3 style={{ color: '#f59e0b', margin: 0, fontSize: '1.125rem' }}>Mirkaneessa Kaffaltii — Lakkoofsa {selectedTicketNum}</h3>
            <div style={{ backgroundColor: '#1e293b', padding: '1rem', borderRadius: '0.25rem', border: '1px solid #334155', fontSize: '0.875rem' }}>
              <p style={{ margin: '0 0 0.5rem 0' }}>🏦 <strong>CBE:</strong> <span style={{ color: '#f59e0b', fontFamily: 'monospace' }}>1000567035658</span></p>
              <p style={{ margin: 0 }}>📱 <strong>Telebirr:</strong> <span style={{ color: '#f59e0b', fontFamily: 'monospace' }}>0942979347</span></p>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Lakkoofsa Resiitii / Transaction No.</label>
              <input type="text" value={txRefInput} onChange={(e) => setTxRefInput(e.target.value)} placeholder="Fkn: FT26XXXXXXXX" style={{ width: '100%', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.25rem', padding: '0.5rem', color: '#fff', boxSizing: 'border-box' }} />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => setIsModalOpen(false)} style={{ width: '50%', backgroundColor: '#475569', color: '#fff', border: 'none', padding: '0.5rem', borderRadius: '0.25rem', fontWeight: 'bold', cursor: 'pointer' }}>Dhiisi</button>
              <button onClick={handleSubmitPayment} style={{ width: '50%', backgroundColor: '#f59e0b', color: '#0f172a', border: 'none', padding: '0.5rem', borderRadius: '0.25rem', fontWeight: 'bold', cursor: 'pointer' }}>Ergi</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
