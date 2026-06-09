export const TABLE1_COLS = [
  { key: 'orderNumber', label: 'Order No', primary: true, width: 120 },
  { key: 'partNo', label: 'Part No', primary: true, width: 100 },
  { key: 'dealerCode', label: 'Dealer Code', width: 100 },
  { key: 'dealer', label: 'Dealer', width: 150 },
  { key: 'division', label: 'Division', width: 80 },
  { key: 'partnerType', label: 'Partner Type', width: 100 },
  { key: 'orderDate', label: 'Order Date', width: 100 },
  { key: 'orderType', label: 'Order Type', width: 100 },
  { key: 'orderSubType', label: 'Sub Type', width: 80 },
  { key: 'orderStatus', label: 'Order Status', width: 80 },
  { key: 'distributorName', label: 'Distributor', width: 150 },
  { key: 'partDesc', label: 'Description', width: 200 },
  { key: 'qtyRequested', label: 'Qty', width: 60 },
  { key: 'value', label: 'Value (₹)', width: 80 },
  { key: 'receivedQty', label: 'Received', width: 70 },
  { key: 'pendingQty', label: 'Pending', width: 70 },
  { key: 'pendingDays', label: 'Days', width: 50 },
  { key: 'status', label: 'Status', width: 80 },
  { key: 'source', label: 'Source', width: 70 },
];

export const TABLE2_COLS = [
  { key: 'orderNumber', label: 'Order No', primary: true, width: 120 },
  { key: 'orderValue', label: 'Value (₹)', width: 80 },
  { key: 'gstin', label: 'GSTIN', width: 140 },
  { key: 'channelType', label: 'Channel', width: 80 },
  { key: 'priorityColour', label: 'Priority', width: 80 },
  { key: 'billToAccount', label: 'Bill To', width: 100 },
  { key: 'status', label: 'Status', width: 80 },
  { key: 'division', label: 'Division', width: 80 },
  { key: 'organization', label: 'Organization', width: 150 },
  { key: 'orderDate', label: 'Order Date', width: 100 },
  { key: 'type', label: 'Type', width: 60 },
  { key: 'orderSubType', label: 'Sub Type', width: 80 },
  { key: 'transporterName', label: 'Transporter', width: 120 },
  { key: 'priority', label: 'Priority Lvl', width: 80 },
  { key: 'comments', label: 'Comments', width: 150 },
];

export const PRIORITY_COLORS = {
  Green: {
    bg: '#14532d',
    text: '#4ade80',
    dot: '#22c55e',
  },
  Red: {
    bg: '#450a0a',
    text: '#f87171',
    dot: '#ef4444',
  },
  Yellow: {
    bg: '#422006',
    text: '#fbbf24',
    dot: '#eab308',
  },
  Black: {
    bg: '#1c1917',
    text: '#a8a29e',
    dot: '#57534e',
  },
};