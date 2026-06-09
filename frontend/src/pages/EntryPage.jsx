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
  const addManual1 = async () => {
    try {
      const saved = await orderItemsApi.createOne(form1);
      setT1(prev => [saved, ...prev]);
      setForm1({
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
      toast.success('Row added to Table 1');
    } catch (e) {
      toast.error(e.message || 'Failed to save');
    }
  };

  const addManual2 = async () => {
    try {
      const saved = await orderSummariesApi.createOne(form2);
      setT2(prev => [saved, ...prev]);
      setForm2({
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
      toast.success('Row added to Table 2');
    } catch (e) {
      toast.error(e.message || 'Failed to save');
    }
  };

  // ================= EDIT =================
  const update = (setter, api) => async (id, key, value) => {
    setter(prev =>
      prev.map((r, index) =>
        (r.id ?? index) === id ? { ...r, [key]: value } : r
      )
    );
    try {
      const row = setter === setT1 ? t1.find(r => (r.id ?? t1.indexOf(r)) === id) : t2.find(r => (r.id ?? t2.indexOf(r)) === id);
      if (row && row.id) {
        await api.update(row.id, row);
        toast.success('Updated successfully');
      }
    } catch (e) {
      toast.error(e.message || 'Failed to update');
    }
  };

  // ================= DELETE =================
  const deleteRow = (setter, api) => async (id) => {
    try {
      const row = setter === setT1 ? t1.find(r => (r.id ?? t1.indexOf(r)) === id) : t2.find(r => (r.id ?? t2.indexOf(r)) === id);
      if (row && row.id) {
        await api.deleteOne(row.id);
      }
      setter(prev =>
        prev.filter((r, index) => (r.id ?? index) !== id)
      );
      toast.success('Deleted successfully');
    } catch (e) {
      toast.error(e.message || 'Failed to delete');
    }
  };

  // ================= EXCEL UPLOAD =================
  const upload1 = async (file) => {
    try {
      const res = await orderItemsApi.preview(file);
      const data = res?.data ?? res ?? [];
      setT1([...data].reverse());
      toast.success(`Previewed ${data.length} rows - Click "Save All" to persist`);
    } catch (e) {
      toast.error(e.message);
    }
  };

  const upload2 = async (file) => {
    try {
      const res = await orderSummariesApi.preview(file);
      const data = res?.data ?? res ?? [];
      setT2([...data].reverse());
      toast.success(`Previewed ${data.length} rows - Click "Save All" to persist`);
    } catch (e) {
      toast.error(e.message);
    }
  };

  // ================= BULK SAVE =================
  const saveAll1 = async () => {
    try {
      const saved = await orderItemsApi.bulkSave(t1);
      setT1(saved);
      toast.success(`Saved ${saved.length} records to database`);
    } catch (e) {
      toast.error(e.message || 'Failed to save');
    }
  };

  const saveAll2 = async () => {
    try {
      const saved = await orderSummariesApi.bulkSave(t2);
      setT2(saved);
      toast.success(`Saved ${saved.length} records to database`);
    } catch (e) {
      toast.error(e.message || 'Failed to save');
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

          <h4 style={{ color: '#6ee7b7', fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Manual Entry</h4>

          <div style={grid}>
            <div style={inputGroup}>
              <label style={label}>Dealer Code *</label>
              <input
                placeholder="DL001"
                value={form1.dealerCode}
                onChange={e => setForm1({ ...form1, dealerCode: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Dealer Name</label>
              <input
                placeholder="ABC Electronics"
                value={form1.dealer}
                onChange={e => setForm1({ ...form1, dealer: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Division</label>
              <input
                placeholder="North"
                value={form1.division}
                onChange={e => setForm1({ ...form1, division: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Order Number *</label>
              <input
                placeholder="ORD-2024-001"
                value={form1.orderNumber}
                onChange={e => setForm1({ ...form1, orderNumber: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Order Date</label>
              <input
                type="date"
                value={form1.orderDate}
                onChange={e => setForm1({ ...form1, orderDate: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Part No *</label>
              <input
                placeholder="PART-001"
                value={form1.partNo}
                onChange={e => setForm1({ ...form1, partNo: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Description</label>
              <input
                placeholder="Part description"
                value={form1.partDesc}
                onChange={e => setForm1({ ...form1, partDesc: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Quantity</label>
              <input
                type="number"
                placeholder="50"
                value={form1.qtyRequested}
                onChange={e => setForm1({ ...form1, qtyRequested: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Value (₹)</label>
              <input
                type="number"
                placeholder="15000"
                value={form1.value}
                onChange={e => setForm1({ ...form1, value: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <button onClick={addManual1} style={btn}>+ Add Row</button>

          <FileUploadZone label="Excel Upload" onFile={upload1} />

          {t1.length > 0 && (
            <button onClick={saveAll1} style={{ ...btn, background: '#3b82f6' }}>
              💾 Save All to Database ({t1.length} rows)
            </button>
          )}

          <DataTable
            rows={t1}
            cols={TABLE1_COLS}
            onCellEdit={update(setT1, orderItemsApi)}
            onDelete={deleteRow(setT1, orderItemsApi)}
          />
        </SectionCard>
      )}

      {activeTab === 'table2' && (
        <SectionCard title="TABLE 2 - SUMMARY" count={t2.length}>

          <h4 style={{ color: '#6ee7b7', fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Manual Entry</h4>

          <div style={grid}>
            <div style={inputGroup}>
              <label style={label}>Order Number *</label>
              <input
                placeholder="ORD-2024-001"
                value={form2.orderNumber}
                onChange={e => setForm2({ ...form2, orderNumber: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Order Value</label>
              <input
                type="number"
                placeholder="15000"
                value={form2.orderValue}
                onChange={e => setForm2({ ...form2, orderValue: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>GSTIN</label>
              <input
                placeholder="29ABCDE1234F1Z5"
                value={form2.gstin}
                onChange={e => setForm2({ ...form2, gstin: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Channel Type</label>
              <input
                placeholder="Direct"
                value={form2.channelType}
                onChange={e => setForm2({ ...form2, channelType: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Priority Colour</label>
              <select
                value={form2.priorityColour}
                onChange={e => setForm2({ ...form2, priorityColour: e.target.value })}
                style={inputStyle}
              >
                <option value="">Select...</option>
                <option value="Red">Red</option>
                <option value="Green">Green</option>
                <option value="Yellow">Yellow</option>
                <option value="Black">Black</option>
              </select>
            </div>

            <div style={inputGroup}>
              <label style={label}>Status</label>
              <select
                value={form2.status}
                onChange={e => setForm2({ ...form2, status: e.target.value })}
                style={inputStyle}
              >
                <option value="">Select...</option>
                <option value="Pending">Pending</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div style={inputGroup}>
              <label style={label}>Division</label>
              <input
                placeholder="North"
                value={form2.division}
                onChange={e => setForm2({ ...form2, division: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Order Date</label>
              <input
                type="date"
                value={form2.orderDate}
                onChange={e => setForm2({ ...form2, orderDate: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={inputGroup}>
              <label style={label}>Transporter</label>
              <input
                placeholder="Fast Logistics"
                value={form2.transporterName}
                onChange={e => setForm2({ ...form2, transporterName: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <button onClick={addManual2} style={btn}>+ Add Row</button>

          <FileUploadZone label="Excel Upload" onFile={upload2} />

          {t2.length > 0 && (
            <button onClick={saveAll2} style={{ ...btn, background: '#3b82f6' }}>
              💾 Save All to Database ({t2.length} rows)
            </button>
          )}

          <DataTable
            rows={t2}
            cols={TABLE2_COLS}
            onCellEdit={update(setT2, orderSummariesApi)}
            onDelete={deleteRow(setT2, orderSummariesApi)}
          />
        </SectionCard>
      )}

    </div>
  );
}

// styles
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
  gap: 12,
  marginBottom: 16
};

const inputGroup = {
  display: 'flex',
  flexDirection: 'column',
  gap: 4
};

const label = {
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: 1,
  color: '#6ee7b7',
  textTransform: 'uppercase'
};

const inputStyle = {
  padding: '8px 12px',
  background: 'rgba(13, 31, 24, 0.6)',
  border: '1px solid #1e3a2a',
  borderRadius: 6,
  color: '#d1fae5',
  fontSize: 12,
  fontFamily: "'DM Mono', monospace",
  outline: 'none',
  transition: 'border-color 0.2s'
};

const btn = {
  margin: '10px 0',
  padding: '10px 16px',
  background: '#22c55e',
  border: 'none',
  borderRadius: 6,
  fontWeight: 700,
  cursor: 'pointer',
  fontSize: 12,
  letterSpacing: 1,
  transition: 'transform 0.1s'
};