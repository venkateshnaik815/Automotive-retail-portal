import { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const Table = ({ columns, data, pageSize = 8, searchable = true, onRowClick }) => {
    const [query, setQuery] = useState('');
    const [sortKey, setSortKey] = useState(null);
    const [sortDir, setSortDir] = useState('asc');
    const [page, setPage] = useState(1);

    const filtered = useMemo(() => {
        if (!query) return data;
        const q = query.toLowerCase();
        return data.filter(row => Object.values(row).some(v => String(v).toLowerCase().includes(q)));
    }, [data, query]);

    const sorted = useMemo(() => {
        if (!sortKey) return filtered;
        return [...filtered].sort((a, b) => {
            const av = a[sortKey], bv = b[sortKey];
            const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
            return sortDir === 'asc' ? cmp : -cmp;
        });
    }, [filtered, sortKey, sortDir]);

    const totalPages = Math.ceil(sorted.length / pageSize);
    const paged = sorted.slice((page - 1) * pageSize, page * pageSize);

    const handleSort = (key) => {
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(key); setSortDir('asc'); }
        setPage(1);
    };

    const handleSearch = (v) => { setQuery(v); setPage(1); };

    return (
        <div className="table-container">
            {searchable && (
                <div className="table-toolbar">
                    <div className="table-search">
                        <Search size={15} />
                        <input
                            type="text"
                            placeholder="Search…"
                            value={query}
                            onChange={e => handleSearch(e.target.value)}
                        />
                    </div>
                    <span className="table-count">{filtered.length} records</span>
                </div>
            )}

            <div className="table-scroll">
                <table className="data-table">
                    <thead>
                        <tr>
                            {columns.map(col => (
                                <th key={col.key} onClick={() => col.sortable !== false && handleSort(col.key)} className={col.sortable !== false ? 'sortable' : ''}>
                                    <div className="th-inner">
                                        {col.label}
                                        {col.sortable !== false && (
                                            <span className="sort-icons">
                                                {sortKey === col.key ? (sortDir === 'asc' ? <ChevronUp size={13} /> : <ChevronDown size={13} />) : <div className="sort-idle" />}
                                            </span>
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {paged.length === 0 ? (
                            <tr><td colSpan={columns.length} className="table-empty">No records found</td></tr>
                        ) : paged.map((row, i) => (
                            <tr key={i} onClick={() => onRowClick?.(row)} className={onRowClick ? 'clickable' : ''}>
                                {columns.map(col => (
                                    <td key={col.key}>
                                        {col.render ? col.render(row[col.key], row) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {totalPages > 1 && (
                <div className="table-pagination">
                    <span className="page-info">Page {page} of {totalPages}</span>
                    <div className="page-btns">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}><ChevronLeft size={15} /></button>
                        {[...Array(Math.min(5, totalPages))].map((_, i) => {
                            const pg = page <= 3 ? i + 1 : page + i - 2;
                            if (pg < 1 || pg > totalPages) return null;
                            return (
                                <button key={pg} onClick={() => setPage(pg)} className={pg === page ? 'active' : ''}>{pg}</button>
                            );
                        })}
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}><ChevronRight size={15} /></button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Table;
