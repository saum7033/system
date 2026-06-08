export const TABLE1_COLS = [
  { key: 'orderNumber', label: 'Order No', primary: true },
  { key: 'partNo', label: 'Part No', primary: true },
  { key: 'dealerCode', label: 'Dealer Code' },
  { key: 'dealer', label: 'Dealer' },
  { key: 'division', label: 'Division' },
  { key: 'partnerType', label: 'Partner Type' },
  { key: 'orderDate', label: 'Order Date' },
  { key: 'orderType', label: 'Order Type' },
  { key: 'orderSubType', label: 'Sub Type' },
  { key: 'orderStatus', label: 'Status' },
  { key: 'distributorName', label: 'Distributor' },
  { key: 'distributorCode', label: 'Distributor Code' },
  { key: 'partDesc', label: 'Part Description' },
  { key: 'qtyRequested', label: 'Qty Requested' },
  { key: 'value', label: 'Value' },
  { key: 'receivedQty', label: 'Received Qty' },
  { key: 'pendingQty', label: 'Pending Qty' },
  { key: 'pendingDays', label: 'Pending Days' },
  { key: 'status', label: 'Status' },
  { key: 'source', label: 'Source' },
];

export const TABLE2_COLS = [
  { key: 'orderNumber', label: 'Order No', primary: true },
  { key: 'orderValue', label: 'Order Value' },
  { key: 'gstin', label: 'GSTIN' },
  { key: 'channelType', label: 'Channel Type' },
  { key: 'priorityColour', label: 'Priority' },
  { key: 'billToAccount', label: 'Bill To' },
  { key: 'status', label: 'Status' },
  { key: 'division', label: 'Division' },
  { key: 'organization', label: 'Organization' },
  { key: 'orderDate', label: 'Order Date' },
  { key: 'type', label: 'Type' },
  { key: 'orderSubType', label: 'Sub Type' },
  { key: 'transporterName', label: 'Transporter' },
  { key: 'priority', label: 'Priority Level' },
  { key: 'comments', label: 'Comments' },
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