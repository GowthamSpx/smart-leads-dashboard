import { FormEvent, useEffect, useState } from 'react';
import { Download, Plus, RefreshCw, Search, Trash2 } from 'lucide-react';
import { api } from '../api/client';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Navbar } from '../components/Navbar';
import { Select } from '../components/Select';
import { useAuth } from '../context/AuthContext';
import { useDebounce } from '../hooks/useDebounce';
import { ApiResponse, Lead, LeadSource, LeadStatus, Pagination } from '../types';
import { exportLeadsToCSV } from '../utils/csv';

interface LeadsPayload {
  leads: Lead[];
  pagination: Pagination;
}

const emptyForm = { name: '', email: '', status: 'New' as LeadStatus, source: 'Website' as LeadSource };

export const Dashboard = () => {
  const { user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');
  const [sort, setSort] = useState<'latest' | 'oldest'>('latest');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await api.get<ApiResponse<LeadsPayload>>('/leads', {
        params: { status: status || undefined, source: source || undefined, search: debouncedSearch || undefined, sort, page }
      });
      setLeads(data.data.leads);
      setPagination(data.data.pagination);
    } catch {
      setError('Unable to load leads. Please check backend and database connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [status, source, sort, page, debouncedSearch]);

  const submitLead = async (event: FormEvent) => {
    event.preventDefault();
    if (form.name.trim().length < 2) return setError('Lead name must be at least 2 characters.');
    if (!form.email.includes('@')) return setError('Enter a valid lead email.');

    try {
      setError('');
      if (editingId) await api.put(`/leads/${editingId}`, form);
      else await api.post('/leads', form);
      setForm(emptyForm);
      setEditingId(null);
      fetchLeads();
    } catch {
      setError('Unable to save lead. Please check the form values.');
    }
  };

  const editLead = (lead: Lead) => {
    setEditingId(lead._id);
    setForm({ name: lead.name, email: lead.email, status: lead.status, source: lead.source });
  };

  const deleteLead = async (id: string) => {
    if (!confirm('Delete this lead? Admin only action.')) return;
    try {
      await api.delete(`/leads/${id}`);
      fetchLeads();
    } catch {
      setError('Delete failed. Only admin users can delete leads.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <section className="grid gap-4 md:grid-cols-4">
          <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <p className="text-sm text-slate-500">Total Results</p>
            <p className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{pagination?.total ?? 0}</p>
          </div>
          {['New', 'Contacted', 'Qualified'].map((item) => (
            <div key={item} className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
              <p className="text-sm text-slate-500">{item}</p>
              <p className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{leads.filter((lead) => lead.status === item).length}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[380px_1fr]">
          <form onSubmit={submitLead} className="h-fit rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-xl font-black text-slate-950 dark:text-white"><Plus size={20} /> {editingId ? 'Update Lead' : 'Create Lead'}</h2>
            <div className="mt-5 space-y-4">
              <Input placeholder="Lead name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input placeholder="Lead email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as LeadStatus })}>
                <option>New</option><option>Contacted</option><option>Qualified</option><option>Lost</option>
              </Select>
              <Select value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value as LeadSource })}>
                <option>Website</option><option>Instagram</option><option>Referral</option>
              </Select>
            </div>
            <Button className="mt-5 w-full">{editingId ? 'Save Changes' : 'Add Lead'}</Button>
            {editingId && <Button type="button" variant="secondary" className="mt-3 w-full" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel Edit</Button>}
          </form>

          <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <h2 className="text-xl font-black text-slate-950 dark:text-white">Leads List</h2>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => exportLeadsToCSV(leads)}><Download size={16} /></Button>
                <Button variant="secondary" onClick={fetchLeads}><RefreshCw size={16} /></Button>
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-4">
              <div className="relative md:col-span-1"><Search className="absolute left-3 top-2.5 text-slate-400" size={16} /><Input className="pl-9" placeholder="Search name/email" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} /></div>
              <Select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All Status</option><option>New</option><option>Contacted</option><option>Qualified</option><option>Lost</option></Select>
              <Select value={source} onChange={(e) => { setSource(e.target.value); setPage(1); }}><option value="">All Sources</option><option>Website</option><option>Instagram</option><option>Referral</option></Select>
              <Select value={sort} onChange={(e) => setSort(e.target.value as 'latest' | 'oldest')}><option value="latest">Latest</option><option value="oldest">Oldest</option></Select>
            </div>

            {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-200">{error}</p>}
            {loading && <p className="mt-6 text-center text-slate-500">Loading leads...</p>}
            {!loading && leads.length === 0 && <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700">No leads found. Create your first lead or change filters.</p>}

            {!loading && leads.length > 0 && (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-slate-500"><tr><th className="p-3">Name</th><th className="p-3">Status</th><th className="p-3">Source</th><th className="p-3">Created</th><th className="p-3">Actions</th></tr></thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead._id} className="border-t border-slate-100 dark:border-slate-800">
                        <td className="p-3"><p className="font-bold text-slate-900 dark:text-white">{lead.name}</p><p className="text-slate-500">{lead.email}</p></td>
                        <td className="p-3"><span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800 dark:text-white">{lead.status}</span></td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{lead.source}</td>
                        <td className="p-3 text-slate-500">{new Date(lead.createdAt).toLocaleDateString()}</td>
                        <td className="p-3"><div className="flex gap-2"><Button variant="secondary" onClick={() => editLead(lead)}>Edit</Button>{user?.role === 'admin' && <Button variant="danger" onClick={() => deleteLead(lead._id)}><Trash2 size={16} /></Button>}</div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {pagination && pagination.totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <Button variant="secondary" disabled={!pagination.hasPrevPage} onClick={() => setPage((p) => p - 1)}>Previous</Button>
                <span className="text-sm text-slate-500">Page {pagination.page} of {pagination.totalPages}</span>
                <Button variant="secondary" disabled={!pagination.hasNextPage} onClick={() => setPage((p) => p + 1)}>Next</Button>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
