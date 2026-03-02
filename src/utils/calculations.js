// Currency formatter
export const formatCurrency = (value, compact = false) => {
    if (compact && value >= 1000) {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0, notation: 'compact' }).format(value);
    }
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
};

// Number formatter
export const formatNumber = (num) => new Intl.NumberFormat('en-US').format(num);

// Date formatter
export const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
};

// Percentage
export const formatPercent = (value) => `${Number(value).toFixed(1)}%`;

// Days since date
export const daysSince = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    return Math.floor(diff / 86400000);
};

// Calculate % change
export const percentChange = (current, previous) => {
    if (!previous) return 0;
    return (((current - previous) / previous) * 100).toFixed(1);
};

// Condition score to label
export const scoreToLabel = (score) => {
    if (score >= 9) return 'Excellent';
    if (score >= 7) return 'Good';
    if (score >= 5) return 'Fair';
    return 'Poor';
};

// Average of numbers
export const average = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

// Status color mapping
export const getStatusColor = (status) => {
    const map = {
        'Available': 'status-available',
        'Active': 'status-available',
        'In Stock': 'status-available',
        'Completed': 'status-available',
        'Closed Won': 'status-available',
        'Paid': 'status-available',
        'Sold': 'status-sold',
        'Closed Lost': 'status-sold',
        'In Progress': 'status-service',
        'Negotiation': 'status-service',
        'In Service': 'status-service',
        'Pending': 'status-pending',
        'Proposal': 'status-pending',
        'Scheduled': 'status-pending',
        'Draft': 'status-pending',
        'Low Stock': 'status-warning',
        'Waiting Parts': 'status-warning',
        'Review': 'status-warning',
        'Warm': 'status-warning',
        'Hot': 'status-hot',
        'Cold': 'status-cold',
        'Out of Stock': 'status-danger',
        'Overdue': 'status-danger',
        'Inactive': 'status-cold',
    };
    return map[status] || 'status-default';
};
