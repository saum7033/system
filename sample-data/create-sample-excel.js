const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// Create sample-data directory if it doesn't exist
const sampleDir = path.join(__dirname, 'sample-data');
if (!fs.existsSync(sampleDir)) {
  fs.mkdirSync(sampleDir, { recursive: true });
}

// Table 1 - Order Items Sample Data
const table1Data = [
  {
    'dealer code': 'DL001',
    'dealer': 'ABC Electronics Ltd',
    'division': 'North',
    'partner type': 'Distributor',
    'order date': '2024-01-15',
    'order number': 'ORD-2024-001',
    'order type': 'Standard',
    'order sub-type': 'Regular',
    'order status': 'Pending',
    'distributor name': 'Tech Distributors Inc',
    'distributor code': 'DIST001',
    'part no': 'PART-001',
    'part desc': 'Power Supply Unit 24V',
    'qty requested': '50',
    'value': '15000',
    'requested qty value': '15000',
    'received qty value': '0',
    'received qty': '0',
    'pending qty': '50',
    'pending days': '5',
    'status': 'Pending'
  },
  {
    'dealer code': 'DL002',
    'dealer': 'XYZ Components',
    'division': 'South',
    'partner type': 'Dealer',
    'order date': '2024-01-16',
    'order number': 'ORD-2024-002',
    'order type': 'Express',
    'order sub-type': 'Urgent',
    'order status': 'Shipped',
    'distributor name': 'Global Parts Co',
    'distributor code': 'DIST002',
    'part no': 'PART-002',
    'part desc': 'Circuit Board Assembly',
    'qty requested': '100',
    'value': '45000',
    'requested qty value': '45000',
    'received qty value': '45000',
    'received qty': '100',
    'pending qty': '0',
    'pending days': '0',
    'status': 'Shipped'
  },
  {
    'dealer code': 'DL003',
    'dealer': 'Tech Solutions Inc',
    'division': 'East',
    'partner type': 'Distributor',
    'order date': '2024-01-17',
    'order number': 'ORD-2024-003',
    'order type': 'Standard',
    'order sub-type': 'Regular',
    'order status': 'Pending',
    'distributor name': 'Tech Distributors Inc',
    'distributor code': 'DIST001',
    'part no': 'PART-003',
    'part desc': 'LED Display Module',
    'qty requested': '25',
    'value': '12500',
    'requested qty value': '12500',
    'received qty value': '0',
    'received qty': '0',
    'pending qty': '25',
    'pending days': '3',
    'status': 'Pending'
  },
  {
    'dealer code': 'DL001',
    'dealer': 'ABC Electronics Ltd',
    'division': 'North',
    'partner type': 'Distributor',
    'order date': '2024-01-18',
    'order number': 'ORD-2024-004',
    'order type': 'Standard',
    'order sub-type': 'Regular',
    'order status': 'Delivered',
    'distributor name': 'Tech Distributors Inc',
    'distributor code': 'DIST001',
    'part no': 'PART-004',
    'part desc': 'Battery Pack 12V',
    'qty requested': '200',
    'value': '40000',
    'requested qty value': '40000',
    'received qty value': '40000',
    'received qty': '200',
    'pending qty': '0',
    'pending days': '0',
    'status': 'Delivered'
  },
  {
    'dealer code': 'DL004',
    'dealer': 'Prime Hardware',
    'division': 'West',
    'partner type': 'Dealer',
    'order date': '2024-01-19',
    'order number': 'ORD-2024-005',
    'order type': 'Express',
    'order sub-type': 'Priority',
    'order status': 'Pending',
    'distributor name': 'Global Parts Co',
    'distributor code': 'DIST002',
    'part no': 'PART-005',
    'part desc': 'Sensor Module Type A',
    'qty requested': '75',
    'value': '30000',
    'requested qty value': '30000',
    'received qty value': '0',
    'received qty': '0',
    'pending qty': '75',
    'pending days': '2',
    'status': 'Pending'
  }
];

// Table 2 - Order Summary Sample Data
const table2Data = [
  {
    'order #': 'ORD-2024-001',
    'expiry date': '2024-12-31',
    'gstin': '29ABCDE1234F1Z5',
    'channel type': 'Direct',
    'priority colour': 'Red',
    'bill to account': 'ACC-001',
    'billing account': 'BILL-001',
    'comments': 'Urgent delivery required',
    'return to account': 'RET-001',
    'ship to account': 'SHIP-001',
    'primary payer account': 'PAY-001',
    'mrc total': '5000',
    'nrc total': '10000',
    'order parts discount': '500',
    'order parts discount %': '5',
    'order value': '15000',
    'other parts charge amount': '200',
    'other parts charge %': '2',
    'line items total': '15000',
    'total line item discount amount': '500',
    'order for': 'Project Alpha',
    'order subtype': 'Regular',
    'pay to account': 'PAY-001',
    'revision': '1',
    'order date': '2024-01-15',
    'transporter name': 'Fast Logistics',
    'consignment/docket #': 'DOC-001',
    'type': 'Sales',
    'status': 'Pending',
    'division': 'North',
    'last name': 'Smith',
    'first name': 'John',
    'priority': 'High',
    'price list': 'PL-001',
    'organization': 'ABC Electronics Ltd',
    'test document': 'No'
  },
  {
    'order #': 'ORD-2024-002',
    'expiry date': '2024-12-31',
    'gstin': '29FGHIJ5678K2L6',
    'channel type': 'Indirect',
    'priority colour': 'Green',
    'bill to account': 'ACC-002',
    'billing account': 'BILL-002',
    'comments': 'Standard delivery',
    'return to account': 'RET-002',
    'ship to account': 'SHIP-002',
    'primary payer account': 'PAY-002',
    'mrc total': '15000',
    'nrc total': '30000',
    'order parts discount': '1500',
    'order parts discount %': '5',
    'order value': '45000',
    'other parts charge amount': '450',
    'other parts charge %': '2',
    'line items total': '45000',
    'total line item discount amount': '1500',
    'order for': 'Project Beta',
    'order subtype': 'Urgent',
    'pay to account': 'PAY-002',
    'revision': '1',
    'order date': '2024-01-16',
    'transporter name': 'Express Delivery',
    'consignment/docket #': 'DOC-002',
    'type': 'Sales',
    'status': 'Shipped',
    'division': 'South',
    'last name': 'Johnson',
    'first name': 'Mary',
    'priority': 'Medium',
    'price list': 'PL-002',
    'organization': 'XYZ Components',
    'test document': 'No'
  },
  {
    'order #': 'ORD-2024-003',
    'expiry date': '2024-12-31',
    'gstin': '29LMNOP9012M3N7',
    'channel type': 'Direct',
    'priority colour': 'Yellow',
    'bill to account': 'ACC-003',
    'billing account': 'BILL-003',
    'comments': 'Expedited processing',
    'return to account': 'RET-003',
    'ship to account': 'SHIP-003',
    'primary payer account': 'PAY-003',
    'mrc total': '4000',
    'nrc total': '8500',
    'order parts discount': '400',
    'order parts discount %': '5',
    'order value': '12500',
    'other parts charge amount': '125',
    'other parts charge %': '2',
    'line items total': '12500',
    'total line item discount amount': '400',
    'order for': 'Project Gamma',
    'order subtype': 'Regular',
    'pay to account': 'PAY-003',
    'revision': '1',
    'order date': '2024-01-17',
    'transporter name': 'Quick Ship',
    'consignment/docket #': 'DOC-003',
    'type': 'Sales',
    'status': 'Pending',
    'division': 'East',
    'last name': 'Williams',
    'first name': 'Robert',
    'priority': 'Medium',
    'price list': 'PL-003',
    'organization': 'Tech Solutions Inc',
    'test document': 'No'
  }
];

// Create Excel file for Table 1
const ws1 = XLSX.utils.json_to_sheet(table1Data);
const wb1 = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb1, ws1, 'Order Items');
XLSX.writeFile(wb1, path.join(sampleDir, 'sample-table1-order-items.xlsx'));
console.log('Created sample-table1-order-items.xlsx');

// Create Excel file for Table 2
const ws2 = XLSX.utils.json_to_sheet(table2Data);
const wb2 = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb2, ws2, 'Order Summary');
XLSX.writeFile(wb2, path.join(sampleDir, 'sample-table2-order-summary.xlsx'));
console.log('Created sample-table2-order-summary.xlsx');

console.log('\nSample Excel files created successfully in sample-data/ directory');
console.log('\nYou can now use these files to test the Excel upload functionality:');
console.log('- sample-table1-order-items.xlsx (5 rows)');
console.log('- sample-table2-order-summary.xlsx (3 rows)');
