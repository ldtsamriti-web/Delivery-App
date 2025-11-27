export const dummyUsers = {
  admin: { username: "admin", password: "adminpass" },
  delivery: { username: "driver1", password: "driverpass" },
  customer: { email: "alice@example.com", password: "custpass" },
};


export const sampleOrders = [
  { id: 'QS1001', item: 'Wireless Headphones', customer: 'Alice', address: '12 Park St, City', status: 'Out for Delivery', lat: 28.6139, lng: 77.2090, date: '2025-09-20' },
  { id: 'QS1002', item: 'Coffee Maker', customer: 'Bob', address: '45 River Rd', status: 'Picked Up', lat: 28.6200, lng: 77.2100, date: '2025-09-21' },
  { id: 'QS1003', item: 'Office Chair', customer: 'Carol', address: '89 Hill Lane', status: 'Shipped', lat: 28.6300, lng: 77.2000, date: '2025-09-22' }
];

export const dummyTracking = {
  QS1001: [
    { time: '09:00', status: 'Picked Up' },
    { time: '10:30', status: 'Out for Delivery' }
  ]
};
