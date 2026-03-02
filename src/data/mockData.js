// ─── USERS ───────────────────────────────────────────────────────────────────
export const users = [
    { id: 1, name: 'Alex Morgan', email: 'admin@nexgile.com', password: 'admin123', role: 'Admin', avatar: 'AM', department: 'Management' },
    { id: 2, name: 'Jordan Lee', email: 'manager@nexgile.com', password: 'manager123', role: 'Manager', avatar: 'JL', department: 'Sales' },
    { id: 3, name: 'Sam Wilson', email: 'user@nexgile.com', password: 'user123', role: 'User', avatar: 'SW', department: 'Service' },
];

// ─── INVENTORY ────────────────────────────────────────────────────────────────
export const inventoryData = [
    { id: 'INV-001', make: 'Toyota', model: 'Camry', year: 2023, color: 'Pearl White', vin: '4T1B11HK3KU261483', status: 'Available', price: 28500, mileage: 12400, location: 'Lot A', acquired: '2024-01-10' },
    { id: 'INV-002', make: 'Honda', model: 'CR-V', year: 2022, color: 'Lunar Silver', vin: '5J6RW2H88NA012345', status: 'Available', price: 32000, mileage: 18700, location: 'Lot B', acquired: '2024-01-15' },
    { id: 'INV-003', make: 'Ford', model: 'F-150', year: 2023, color: 'Rapid Red', vin: '1FTFW1E55NFA67890', status: 'Sold', price: 45000, mileage: 5200, location: 'Lot A', acquired: '2024-01-20' },
    { id: 'INV-004', make: 'BMW', model: 'X5', year: 2022, color: 'Space Gray', vin: '5UXCR6C54N9L85674', status: 'In Service', price: 62000, mileage: 22100, location: 'Service Bay', acquired: '2024-02-01' },
    { id: 'INV-005', make: 'Tesla', model: 'Model 3', year: 2023, color: 'Midnight Blue', vin: '5YJ3E1EA1PF123456', status: 'Available', price: 41000, mileage: 8900, location: 'Lot C', acquired: '2024-02-05' },
    { id: 'INV-006', make: 'Chevrolet', model: 'Silverado', year: 2022, color: 'Summit White', vin: '1GCUDDED4NZ123456', status: 'Available', price: 38500, mileage: 31200, location: 'Lot B', acquired: '2024-02-10' },
    { id: 'INV-007', make: 'Hyundai', model: 'Tucson', year: 2023, color: 'Phantom Black', vin: '5NMJFCAE2NH012345', status: 'Pending', price: 29000, mileage: 6700, location: 'Lot A', acquired: '2024-02-15' },
    { id: 'INV-008', make: 'Audi', model: 'Q7', year: 2022, color: 'Glacier White', vin: 'WA1VAAF74LD017890', status: 'Available', price: 71000, mileage: 14500, location: 'Showroom', acquired: '2024-02-20' },
];

// ─── APPRAISAL ────────────────────────────────────────────────────────────────
export const appraisalData = [
    { id: 'APP-001', customer: 'James Carter', vehicle: '2020 Toyota RAV4', vin: '2T3BWRFV1LW056789', condition: 'Good', exterior: 8, interior: 7, mechanical: 9, estimatedValue: 24500, status: 'Completed', date: '2024-02-28', appraiser: 'Mike Chen' },
    { id: 'APP-002', customer: 'Sarah Johnson', vehicle: '2019 Honda Accord', vin: '1HGCV1F34KA089012', condition: 'Fair', exterior: 6, interior: 5, mechanical: 7, estimatedValue: 17800, status: 'Pending', date: '2024-02-27', appraiser: 'Lisa Park' },
    { id: 'APP-003', customer: 'Robert Williams', vehicle: '2021 Ford Explorer', vin: '1FMSK8DH8MGA34567', condition: 'Excellent', exterior: 9, interior: 9, mechanical: 10, estimatedValue: 36000, status: 'Approved', date: '2024-02-26', appraiser: 'Mike Chen' },
    { id: 'APP-004', customer: 'Emily Davis', vehicle: '2018 Chevrolet Tahoe', vin: '1GNSKCKC5JR234567', condition: 'Fair', exterior: 5, interior: 6, mechanical: 6, estimatedValue: 28000, status: 'Review', date: '2024-02-25', appraiser: 'Tom Reed' },
    { id: 'APP-005', customer: 'David Martinez', vehicle: '2022 GMC Sierra', vin: '3GTP9EED2NG567890', condition: 'Good', exterior: 8, interior: 8, mechanical: 8, estimatedValue: 42000, status: 'Completed', date: '2024-02-24', appraiser: 'Lisa Park' },
];

// ─── SALES ────────────────────────────────────────────────────────────────────
export const salesData = [
    { id: 'SAL-001', customer: 'Michael Brown', vehicle: '2023 Toyota Camry', salesperson: 'Jordan Lee', amount: 28500, status: 'Closed Won', date: '2024-02-28', commission: 855, stage: 'Closed' },
    { id: 'SAL-002', customer: 'Jennifer Wilson', vehicle: '2022 Honda CR-V', salesperson: 'Chris Evans', amount: 32000, status: 'Negotiation', date: '2024-02-27', commission: 960, stage: 'Negotiation' },
    { id: 'SAL-003', customer: 'Thomas Anderson', vehicle: '2023 Tesla Model 3', salesperson: 'Jordan Lee', amount: 41000, status: 'Proposal', date: '2024-02-26', commission: 1230, stage: 'Proposal' },
    { id: 'SAL-004', customer: 'Lisa Martinez', vehicle: '2022 BMW X5', salesperson: 'Sara Kim', amount: 62000, status: 'Closed Won', date: '2024-02-25', commission: 1860, stage: 'Closed' },
    { id: 'SAL-005', customer: 'Andrew Taylor', vehicle: '2022 Chevrolet Silverado', salesperson: 'Chris Evans', amount: 38500, status: 'Qualified', date: '2024-02-24', commission: 1155, stage: 'Qualified' },
    { id: 'SAL-006', customer: 'Rachel Thompson', vehicle: '2023 Hyundai Tucson', salesperson: 'Sara Kim', amount: 29000, status: 'Closed Lost', date: '2024-02-23', commission: 0, stage: 'Closed' },
    { id: 'SAL-007', customer: 'Kevin Harris', vehicle: '2022 Audi Q7', salesperson: 'Jordan Lee', amount: 71000, status: 'Proposal', date: '2024-02-22', commission: 2130, stage: 'Proposal' },
];

// ─── CRM ──────────────────────────────────────────────────────────────────────
export const crmData = [
    { id: 'CRM-001', name: 'Michael Brown', email: 'mbrown@email.com', phone: '(555) 234-5678', type: 'Customer', status: 'Active', source: 'Website', score: 92, lastContact: '2024-02-28', value: 28500, notes: 'Purchased Camry, interested in SUV' },
    { id: 'CRM-002', name: 'Jennifer Wilson', email: 'jwilson@email.com', phone: '(555) 345-6789', type: 'Lead', status: 'Hot', source: 'Referral', score: 85, lastContact: '2024-02-27', value: 32000, notes: 'Test drove CR-V, negotiating price' },
    { id: 'CRM-003', name: 'Thomas Anderson', email: 'tanderson@email.com', phone: '(555) 456-7890', type: 'Prospect', status: 'Warm', source: 'Walk-in', score: 70, lastContact: '2024-02-26', value: 41000, notes: 'Interested in Tesla Model 3' },
    { id: 'CRM-004', name: 'Lisa Martinez', email: 'lmartinez@email.com', phone: '(555) 567-8901', type: 'Customer', status: 'Active', source: 'Call', score: 95, lastContact: '2024-02-25', value: 62000, notes: 'Bought BMW X5, VIP customer' },
    { id: 'CRM-005', name: 'Andrew Taylor', email: 'ataylor@email.com', phone: '(555) 678-9012', type: 'Lead', status: 'Cold', source: 'Social', score: 45, lastContact: '2024-02-20', value: 38500, notes: 'Initial inquiry for pickup truck' },
    { id: 'CRM-006', name: 'Patricia Lee', email: 'plee@email.com', phone: '(555) 789-0123', type: 'Prospect', status: 'Warm', source: 'Website', score: 65, lastContact: '2024-02-22', value: 52000, notes: 'Looking for luxury sedan' },
    { id: 'CRM-007', name: 'Daniel Garcia', email: 'dgarcia@email.com', phone: '(555) 890-1234', type: 'Customer', status: 'Inactive', source: 'Showroom', score: 30, lastContact: '2024-01-15', value: 18000, notes: 'Previous purchase, no recent activity' },
];

// ─── FINANCE ──────────────────────────────────────────────────────────────────
export const financeData = [
    { id: 'FIN-001', type: 'Invoice', description: 'Vehicle Sale - Toyota Camry', customer: 'Michael Brown', amount: 28500, status: 'Paid', date: '2024-02-28', dueDate: '2024-03-14', category: 'Sales' },
    { id: 'FIN-002', type: 'Invoice', description: 'Vehicle Sale - BMW X5', customer: 'Lisa Martinez', amount: 62000, status: 'Paid', date: '2024-02-25', dueDate: '2024-03-11', category: 'Sales' },
    { id: 'FIN-003', type: 'Invoice', description: 'Service - Engine Overhaul', customer: 'James Carter', amount: 3800, status: 'Pending', date: '2024-02-27', dueDate: '2024-03-13', category: 'Service' },
    { id: 'FIN-004', type: 'Expense', description: 'Lot Maintenance & Utilities', customer: 'Internal', amount: 4200, status: 'Paid', date: '2024-02-26', dueDate: '2024-02-26', category: 'Operations' },
    { id: 'FIN-005', type: 'Invoice', description: 'Parts Supply Order', customer: 'Service Dept', amount: 12500, status: 'Overdue', date: '2024-02-10', dueDate: '2024-02-24', category: 'Parts' },
    { id: 'FIN-006', type: 'Invoice', description: 'Detailing & Reconditioning x5', customer: 'Internal', amount: 2200, status: 'Pending', date: '2024-02-28', dueDate: '2024-03-14', category: 'Operations' },
    { id: 'FIN-007', type: 'Expense', description: 'Marketing Campaign - Q1', customer: 'Internal', amount: 8500, status: 'Paid', date: '2024-02-15', dueDate: '2024-02-15', category: 'Marketing' },
    { id: 'FIN-008', type: 'Invoice', description: 'Vehicle Sale - Tesla Model 3', customer: 'Thomas Anderson', amount: 41000, status: 'Draft', date: '2024-02-26', dueDate: '2024-03-12', category: 'Sales' },
];

// ─── SERVICE ─────────────────────────────────────────────────────────────────
export const serviceData = [
    { id: 'SVC-001', customer: 'James Carter', vehicle: '2020 Toyota RAV4', vin: '2T3BWRFV1LW056789', type: 'Engine Overhaul', technician: 'Carlos Ruiz', status: 'In Progress', priority: 'High', estimate: 3800, actual: null, created: '2024-02-27', eta: '2024-03-05' },
    { id: 'SVC-002', customer: 'Susan Miller', vehicle: '2021 Honda Pilot', vin: '5FNYF6H52MB056789', type: 'Brake Replacement', technician: 'Mike Torres', status: 'Completed', priority: 'Normal', estimate: 680, actual: 645, created: '2024-02-26', eta: '2024-02-28' },
    { id: 'SVC-003', customer: 'BMW X5 - Lot', vehicle: '2022 BMW X5', vin: '5UXCR6C54N9L85674', type: 'Multi-Point Inspection', technician: 'Carlos Ruiz', status: 'Waiting Parts', priority: 'Normal', estimate: 420, actual: null, created: '2024-02-25', eta: '2024-03-02' },
    { id: 'SVC-004', customer: 'David Kim', vehicle: '2019 Kia Sorento', vin: '5XYPGDA54KG456789', type: 'Oil Change & Tires', technician: 'Jake Wilson', status: 'Scheduled', priority: 'Low', estimate: 320, actual: null, created: '2024-02-28', eta: '2024-03-01' },
    { id: 'SVC-005', customer: 'Mary Thompson', vehicle: '2018 Ford Escape', vin: '1FMCU9GD5JUA23456', type: 'AC Repair', technician: 'Mike Torres', status: 'Completed', priority: 'High', estimate: 950, actual: 1100, created: '2024-02-24', eta: '2024-02-27' },
    { id: 'SVC-006', customer: 'Robert Davis', vehicle: '2020 Chevy Malibu', vin: '1G1ZD5ST8LF043219', type: 'Transmission Service', technician: 'Jake Wilson', status: 'In Progress', priority: 'High', estimate: 2200, actual: null, created: '2024-02-28', eta: '2024-03-04' },
];

// ─── PARTS ────────────────────────────────────────────────────────────────────
export const partsData = [
    { id: 'PRT-001', name: 'Brake Pad Set (Front)', partNumber: 'BP-001-F', category: 'Brakes', supplier: 'ACDelco', cost: 45, price: 89, stock: 24, minStock: 10, status: 'In Stock', location: 'Shelf A-1' },
    { id: 'PRT-002', name: 'Engine Oil 5W-30 (5L)', partNumber: 'OIL-530-5', category: 'Fluids', supplier: 'Mobil', cost: 22, price: 48, stock: 86, minStock: 30, status: 'In Stock', location: 'Shelf B-3' },
    { id: 'PRT-003', name: 'Air Filter - Universal', partNumber: 'AF-UNIV-1', category: 'Filters', supplier: 'K&N', cost: 35, price: 72, stock: 4, minStock: 8, status: 'Low Stock', location: 'Shelf A-4' },
    { id: 'PRT-004', name: 'Spark Plug Set (4pc)', partNumber: 'SP-SET-4', category: 'Ignition', supplier: 'NGK', cost: 28, price: 58, stock: 0, minStock: 10, status: 'Out of Stock', location: 'Shelf C-2' },
    { id: 'PRT-005', name: 'Cabin Air Filter', partNumber: 'CAF-001', category: 'Filters', supplier: 'Bosch', cost: 18, price: 38, stock: 31, minStock: 12, status: 'In Stock', location: 'Shelf A-5' },
    { id: 'PRT-006', name: 'Alternator - 140A', partNumber: 'ALT-140', category: 'Electrical', supplier: 'Remy', cost: 145, price: 285, stock: 3, minStock: 5, status: 'Low Stock', location: 'Shelf D-1' },
    { id: 'PRT-007', name: 'Radiator Coolant (1L)', partNumber: 'RC-PRST-1', category: 'Fluids', supplier: 'Prestone', cost: 12, price: 28, stock: 45, minStock: 20, status: 'In Stock', location: 'Shelf B-2' },
    { id: 'PRT-008', name: 'Timing Belt Kit', partNumber: 'TBK-001', category: 'Engine', supplier: 'Gates', cost: 95, price: 190, stock: 2, minStock: 4, status: 'Low Stock', location: 'Shelf C-4' },
    { id: 'PRT-009', name: 'Windshield Wiper Blades Set', partNumber: 'WW-SET-24', category: 'Exterior', supplier: 'Rain-X', cost: 24, price: 52, stock: 18, minStock: 10, status: 'In Stock', location: 'Shelf E-1' },
    { id: 'PRT-010', name: 'Battery 12V 650CCA', partNumber: 'BAT-12-650', category: 'Electrical', supplier: 'Optima', cost: 165, price: 320, stock: 7, minStock: 4, status: 'In Stock', location: 'Shelf D-3' },
];

// ─── ANALYTICS / CHARTS ───────────────────────────────────────────────────────
export const revenueByMonth = [
    { month: 'Sep', revenue: 185000, expenses: 112000, profit: 73000 },
    { month: 'Oct', revenue: 210000, expenses: 128000, profit: 82000 },
    { month: 'Nov', revenue: 195000, expenses: 118000, profit: 77000 },
    { month: 'Dec', revenue: 245000, expenses: 140000, profit: 105000 },
    { month: 'Jan', revenue: 220000, expenses: 132000, profit: 88000 },
    { month: 'Feb', revenue: 268000, expenses: 148000, profit: 120000 },
];

export const salesByRep = [
    { name: 'Jordan Lee', sales: 165000, deals: 6, target: 180000, avatar: 'JL', badge: 'Rising Star', closureTime: 12, efficiency: 92 },
    { name: 'Chris Evans', sales: 142000, deals: 5, target: 160000, avatar: 'CE', badge: 'Top Performer', closureTime: 8, efficiency: 95 },
    { name: 'Sara Kim', sales: 195000, deals: 7, target: 190000, avatar: 'SK', badge: 'Top Performer', closureTime: 10, efficiency: 98 },
    { name: 'Tom Reed', sales: 98000, deals: 4, target: 140000, avatar: 'TR', badge: 'Needs Attention', closureTime: 18, efficiency: 74 },
];

export const hrTeamInsights = {
    avgClosureTime: 12,
    bestPerformer: 'Sara Kim',
    improvementNeeded: 'Tom Reed',
    teamEfficiency: 89.5,
    totalCommissions: 12450
};

export const crmRepPerformance = [
    { name: 'Rahul', deals: 12, revenue: 820000, conversion: 78, score: 85, badge: 'Top Performer' },
    { name: 'Sneha', deals: 9, revenue: 650000, conversion: 72, score: 64, badge: '' },
    { name: 'Arjun', deals: 15, revenue: 980000, conversion: 81, score: 92, badge: 'Top Performer' },
    { name: 'Priya', deals: 7, revenue: 420000, conversion: 58, score: 52, badge: '' },
];

export const crmInsights = [
    { id: 1, text: 'Arjun closed 25% more deals than last month', type: 'positive' },
    { id: 2, text: 'Sneha requires follow-up improvement', type: 'warning' },
    { id: 3, text: 'Team conversion rate increased by 5% this week', type: 'positive' },
];

export const inventoryByStatus = [
    { name: 'Available', value: 42, color: '#10b981' },
    { name: 'Sold', value: 28, color: '#6366f1' },
    { name: 'In Service', value: 12, color: '#f59e0b' },
    { name: 'Pending', value: 8, color: '#3b82f6' },
    { name: 'Reserved', value: 10, color: '#ec4899' },
];

export const serviceByType = [
    { type: 'Oil Change', count: 45, revenue: 8100 },
    { type: 'Brakes', count: 28, revenue: 19600 },
    { type: 'Transmission', count: 12, revenue: 26400 },
    { type: 'Engine', count: 8, revenue: 30400 },
    { type: 'AC/Cooling', count: 19, revenue: 18050 },
    { type: 'Electrical', count: 22, revenue: 13200 },
];

export const kpiData = {
    totalRevenue: 268000,
    totalVehicles: 100,
    activeLeads: 47,
    openWorkOrders: 18,
    monthlySales: 12,
    avgDealSize: 38500,
    customerSatisfaction: 94.2,
    partsInventoryValue: 128400,
};
