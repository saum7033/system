import React, { useState, useEffect } from 'react';
import SectionCard from '../components/SectionCard';
import FileUploadZone from '../components/FileUploadZone';
import DataTable from '../components/DataTable';
import { TABLE1_COLS, TABLE2_COLS } from '../utils/columns';
import { orderItemsApi, orderSummariesApi } from '../api';
import toast from 'react-hot-toast';

export default function EntryPage() {
  const [activeTab, setActiveTab] = useState('table1');

  const [t1, setT1] = useState([]);
  const [t2, setT2] = useState([]);

  const [form1, setForm1] = useState({
    dealerCode: '',
    dealer: '',
    division: '',
    orderNumber: '',
    orderDate: '',
    partNo: '',
    partDesc: '',
    qtyRequested: '',
    value: ''
  });

  const [form2, setForm2] = useState({
    orderNumber: '',
    orderValue: '',
    gstin: '',
    channelType: '',
    priorityColour: '',
    billToAccount: '',
    status: '',
    division: '',
    organization: ''
  });

  // ================= FIXED REFRESH LOAD =================
  useEffect(() => {
    const loadData = async () => {
      try {
        const [res1, res2] = await Promise.all([
          orderItemsApi.getAll(),
          orderSummariesApi.getAll()
        ]);

        // ✅ SAFE EXTRACTION (this fixes refresh empty issue)
        const data1 =
          res1?.data ??
          (Array.isArray(res1) ? res1 : []);

        const data2 =
          res2?.data ??
          (Array.isArray(res2) ? res2 : []);

        setT1(Array.isArray(data1) ? [...data1].reverse() : []);
        setT2(Array.isArray(data2) ? [...data2].reverse() : []);

      } catch (e) {
        console.log("LOAD ERROR:", e);
        toast.error(e?.message || "Failed to load data");
        setT1([]);
        setT2([]);
      }
    };

    loadData();
  }, []);

  // ================= MANUAL ADD =================
  const addManual1 = () => {
    setT1(prev => [{ id: Date.now(), ...form1 }, ...prev]);
    toast.success('Row added to Table 1');
  };

  const addManual2 = () => {
    setT2(prev => [{ id: Date.now(), ...form2 }, ...prev]);
    toast.success('Row added to Table 2');
  };

  // ================= EDIT =================
  const update = (setter) => (id, key, value) => {
    setter(prev =>
      prev.map((r, index) =>
        (r.id ?? index) === id ? { ...r, [key]: value } : r
      )
    );
  };

  // ================= DELETE =================
  const deleteRow = (setter) => (id) => {
    setter(prev =>
      prev.filter((r, index) => (r.id ?? index) !== id)
    );
  };

  // ================= EXCEL UPLOAD =================
  const upload1 = async (file) => {
    try {
      const res = await orderItemsApi.preview(file);
      const data = res?.data ?? res ?? [];
      setT1([...data].reverse());
    } catch (e) {
      toast.error(e.message);
    }
  };

  const upload2 = async (file) => {
    try {
      const res = await orderSummariesApi.preview(file);
      const data = res?.data ?? res ?? [];
      setT2([...data].reverse());
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <button onClick={() => setActiveTab('table1')} style={tab(activeTab === 'table1')}>
          TABLE 1
        </button>
        <button onClick={() => setActiveTab('table2')} style={tab(activeTab === 'table2')}>
          TABLE 2
        </button>
      </div>

      {activeTab === 'table1' && (
        <SectionCard title="TABLE 1 - ORDER ITEMS" count={t1.length}>

          <h4>Manual Entry</h4>

          <div style={grid}>
            <input placeholder="Dealer Code *"
              onChange={e => setForm1({ ...form1, dealerCode: e.target.value })} />

            <input placeholder="Dealer Name"
              onChange={e => setForm1({ ...form1, dealer: e.target.value })} />

            <input placeholder="Division"
              onChange={e => setForm1({ ...form1, division: e.target.value })} />

            <input placeholder="Order Number *"
              onChange={e => setForm1({ ...form1, orderNumber: e.target.value })} />

            <input placeholder="Order Date"
              onChange={e => setForm1({ ...form1, orderDate: e.target.value })} />

            <input placeholder="Part No *"
              onChange={e => setForm1({ ...form1, partNo: e.target.value })} />

            <input placeholder="Description"
              onChange={e => setForm1({ ...form1, partDesc: e.target.value })} />

            <input placeholder="Quantity"
              onChange={e => setForm1({ ...form1, qtyRequested: e.target.value })} />

            <input placeholder="Value (₹)"
              onChange={e => setForm1({ ...form1, value: e.target.value })} />
          </div>

          <button onClick={addManual1} style={btn}>+ Add Row</button>

          <FileUploadZone label="Excel Upload" onFile={upload1} />

          <DataTable
            rows={t1}
            cols={TABLE1_COLS}
            onCellEdit={update(setT1)}
            onDelete={deleteRow(setT1)}
          />
        </SectionCard>
      )}

      {activeTab === 'table2' && (
        <SectionCard title="TABLE 2 - SUMMARY" count={t2.length}>

          <h4>Manual Entry</h4>

          <div style={grid}>
            <input placeholder="Order Number *"
              onChange={e => setForm2({ ...form2, orderNumber: e.target.value })} />

            <input placeholder="Order Value"
              onChange={e => setForm2({ ...form2, orderValue: e.target.value })} />

            <input placeholder="GSTIN"
              onChange={e => setForm2({ ...form2, gstin: e.target.value })} />

            <input placeholder="Channel Type"
              onChange={e => setForm2({ ...form2, channelType: e.target.value })} />

            <input placeholder="Priority Colour"
              onChange={e => setForm2({ ...form2, priorityColour: e.target.value })} />

            <input placeholder="Status"
              onChange={e => setForm2({ ...form2, status: e.target.value })} />

            <input placeholder="Division"
              onChange={e => setForm2({ ...form2, division: e.target.value })} />

            <input type="datetime-local"
              onChange={e => setForm2({ ...form2, orderDate: e.target.value })} />

            <input placeholder="Transporter"
              onChange={e => setForm2({ ...form2, transporterName: e.target.value })} />
          </div>

          <button onClick={addManual2} style={btn}>+ Add Row</button>

          <FileUploadZone label="Excel Upload" onFile={upload2} />

          <DataTable
            rows={t2}
            cols={TABLE2_COLS}
            onCellEdit={update(setT2)}
            onDelete={deleteRow(setT2)}
          />
        </SectionCard>
      )}

    </div>
  );
}

// styles unchanged
const tab = (active) => ({
  padding: '8px 14px',
  borderRadius: 6,
  border: '1px solid #1e3a2a',
  background: active ? '#22c55e' : 'transparent',
  color: active ? '#000' : '#6ee7b7',
  cursor: 'pointer',
  fontWeight: 700
});

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 8,
  marginBottom: 10
};

const btn = {
  margin: '10px 0',
  padding: '8px 12px',
  background: '#22c55e',
  border: 'none',
  borderRadius: 6,
  fontWeight: 700,
  cursor: 'pointer'
};