import React, { useEffect, useState } from 'react';
import { Download, Plus, Box, AlertTriangle, AlertCircle, TrendingUp, Search, Filter, Cpu, Settings, Droplet, Layers, Cable, Edit, MoreVertical, X, Save } from 'lucide-react';
import { fetchInventoryData } from '../../services/api';
import { useNavigate } from 'react-router-dom';

import PageWrapper from '../layout/PageWrapper';

const InventoryItemModal = ({ item, isAdd, isOpen, onClose, onSave }: { item: any, isAdd?: boolean, isOpen: boolean, onClose: () => void, onSave: (item: any) => void }) => {
  const defaultItem = { 
    id: `INV-${Date.now()}`, 
    name: '', 
    sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`, 
    category: '', 
    stock: 0, 
    reorder: 0, 
    supplier: '', 
    status: 'In Stock', 
    icon: 'box' 
  };
  const [editedItem, setEditedItem] = useState(item || defaultItem);

  useEffect(() => {
    if (isOpen) {
      setEditedItem(item || defaultItem);
    }
  }, [item, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(editedItem);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-lg relative z-10 overflow-hidden border border-slate-200/60 transition-all transform scale-100 opacity-100">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${isAdd ? 'bg-emerald-100/60 text-emerald-600' : 'bg-blue-100/60 text-blue-600'}`}>
              {isAdd ? <Plus size={20} className="stroke-[2.5]" /> : <Edit size={20} className="stroke-[2.5]" />}
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-slate-900 tracking-tight">{isAdd ? 'Add New Item' : 'Edit Inventory Item'}</h3>
              <p className="text-[13px] text-slate-500 font-medium font-mono">{editedItem.sku}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200/50 rounded-full text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Item Name</label>
              <input 
                type="text" 
                value={editedItem?.name} 
                onChange={(e) => setEditedItem({...editedItem, name: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
                placeholder="e.g. Copper Coil"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Category</label>
              <input 
                type="text" 
                value={editedItem?.category} 
                onChange={(e) => setEditedItem({...editedItem, category: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
                placeholder="e.g. Raw Materials"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">In Stock</label>
              <input 
                type="number" 
                value={editedItem?.stock} 
                onChange={(e) => setEditedItem({...editedItem, stock: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[15px] font-bold font-mono text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Reorder Point</label>
              <input 
                type="number" 
                value={editedItem?.reorder} 
                onChange={(e) => setEditedItem({...editedItem, reorder: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[15px] font-bold font-mono text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Supplier</label>
            <input 
              type="text" 
              value={editedItem?.supplier} 
              onChange={(e) => setEditedItem({...editedItem, supplier: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
              placeholder="e.g. Global Tech Supply"
            />
          </div>
        </div>

        <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-end gap-3 rounded-b-[24px]">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 text-slate-600 font-bold text-[13px] hover:bg-slate-200/50 rounded-xl transition-colors tracking-wide cursor-pointer"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className={`flex items-center gap-2 px-6 py-2.5 text-white font-bold text-[13px] rounded-xl transition-all shadow-md active:scale-[0.98] tracking-wide cursor-pointer ${isAdd ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            <Save size={16} />
            {isAdd ? 'Add Item' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Inventory() {
  const [data, setData] = useState<any>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All Categories');
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchInventoryData().then(setData);
  }, []);

  const handleEdit = (item: any) => {
    setSelectedItem(item);
    setIsAddMode(false);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setSelectedItem(null);
    setIsAddMode(true);
    setIsModalOpen(true);
  };

  const handleSave = (updatedItem: any) => {
    setData((prev: any) => {
      if (isAddMode) {
        return {
          ...prev,
          inventory: [updatedItem, ...prev.inventory],
          kpis: {
            ...prev.kpis,
            totalSku: {
               ...prev.kpis.totalSku,
               value: (parseInt(prev.kpis.totalSku.value) + 1).toString()
            }
          }
        };
      } else {
        return {
          ...prev,
          inventory: prev.inventory.map((i: any) => i.id === updatedItem.id ? updatedItem : i)
        };
      }
    });
    setIsModalOpen(false);
  };

  if (!data) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-pulse text-slate-400 font-medium">Loading Inventory Data...</div>
      </div>
    );
  }

  const filteredInventory = data.inventory.filter((item: any) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'All Categories' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All Categories', ...Array.from(new Set(data.inventory.map((item: any) => item.category)))] as string[];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Stock':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold bg-green-50 text-green-700 w-[100px] justify-center"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{status}</span>;
      case 'Low Stock':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold bg-amber-100 text-amber-700 w-[100px] justify-center"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>{status}</span>;
      case 'Out of Stock':
        return <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold bg-red-100 text-red-700 w-[100px] justify-center"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>{status}</span>;
      default:
        return <span>{status}</span>;
    }
  };

  const getItemIcon = (iconName: string) => {
    const props = { size: 20, className: "text-slate-500 stroke-[1.5]" };
    switch (iconName) {
      case 'cpu': return <Cpu {...props} />;
      case 'settings': return <Settings {...props} />;
      case 'droplet': return <Droplet {...props} />;
      case 'layers': return <Layers {...props} />;
      case 'cable': return <Cable {...props} />;
      default: return <Box {...props} />;
    }
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      <InventoryItemModal 
        item={selectedItem} 
        isAdd={isAddMode}
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSave} 
      />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Inventory Management</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Manage and track all raw materials, spare parts, and finished goods.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/export')}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors bg-white shadow-sm text-[14px] active:scale-[0.98]"
          >
            <Download size={16} />
            Export
          </button>
          <button 
            onClick={handleAddClick}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all shadow-sm shadow-blue-600/20 text-[14px] hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus size={16} />
            Add New Item
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 flex flex-col justify-between h-[140px] shadow-sm relative overflow-hidden group hover:border-blue-200 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-slate-100 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-blue-50 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Total Sku Count</h3>
            <div className="text-slate-500 group-hover:text-blue-600 transition-colors">
              <Box size={22} className="stroke-[1.5]" />
            </div>
          </div>
          <div className="relative z-10">
            <div className="text-[36px] leading-none font-bold text-slate-900 tracking-tight font-mono">{data.kpis.totalSku.value}</div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 border-t-4 border-t-amber-400 flex flex-col justify-between h-[140px] shadow-sm relative overflow-hidden group hover:border-amber-200 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-50 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-amber-100 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Low Stock Items</h3>
            <div className="text-amber-500">
              <AlertTriangle size={22} className="stroke-[1.5]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 relative z-10">
            <div className="text-[36px] leading-none font-bold text-amber-500 tracking-tight font-mono">{data.kpis.lowStock.value}</div>
            <div className="text-[15px] font-medium text-slate-400">Items</div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 border-t-4 border-t-red-500 flex flex-col justify-between h-[140px] shadow-sm relative overflow-hidden group hover:border-red-200 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-50 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-red-100 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Out of Stock</h3>
            <div className="text-red-500">
              <AlertCircle size={22} className="stroke-[1.5]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 relative z-10">
            <div className="text-[36px] leading-none font-bold text-red-500 tracking-tight font-mono">{data.kpis.outOfStock.value}</div>
            <div className="text-[15px] font-medium text-slate-400">Items</div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 flex flex-col justify-between h-[140px] shadow-sm relative overflow-hidden group hover:border-emerald-200 transition-colors border-t-4 border-t-emerald-400">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-50 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-emerald-100 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">Monthly Consumption</h3>
            <div className="text-emerald-500">
              <TrendingUp size={22} className="stroke-[1.5]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 relative z-10 font-mono">
            <div className="text-[36px] leading-none font-bold text-slate-900 tracking-tight">{data.kpis.monthlyConsumption.value}</div>
            <div className="text-[13px] font-medium text-slate-500 pb-1 leading-tight font-sans">
              {data.kpis.monthlyConsumption.subtext}
            </div>
          </div>
        </div>

      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50">
          <div className="flex items-center gap-3 w-full sm:w-1/2">
             <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 stroke-[1.5]" size={18} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter items by name or SKU..." 
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 shadow-sm"
                />
             </div>
          </div>
          <div>
            <select 
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="appearance-none px-4 py-2.5 border border-slate-200 rounded-xl text-[14px] font-medium text-slate-700 hover:bg-slate-50 transition-colors bg-white shadow-sm cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 min-w-[180px]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-500 font-bold uppercase text-[11px] tracking-widest bg-slate-50/30">
                <th className="px-6 py-4 w-[280px]">Item</th>
                <th className="px-4 py-4">Sku</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4 text-center">Qty In Stock</th>
                <th className="px-4 py-4 text-center">Reorder Pt</th>
                <th className="px-4 py-4">Supplier</th>
                <th className="px-6 py-4 text-center w-[120px]">Status</th>
                <th className="px-4 py-4 w-[80px]"></th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-500 text-[14px]">
                    No inventory items match your search.
                  </td>
                </tr>
              ) : (
                filteredInventory.map((item: any, index: number) => (
                  <tr key={item.id} className={`group transition-colors ${index !== filteredInventory.length - 1 ? "border-b border-slate-100" : ""} hover:bg-blue-50/30`}>
                    <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 text-slate-500 shrink-0 group-hover:bg-blue-100/50 group-hover:text-blue-600 transition-colors">
                        {getItemIcon(item.icon)}
                      </div>
                      <span className="font-medium text-slate-900 text-[14px] leading-tight grow">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-slate-500 text-[14px]">{item.sku}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-slate-500 text-[14px]">{item.category}</span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className="text-slate-900 font-bold text-[15px]">{item.stock}</span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className="text-slate-500 text-[14px]">{item.reorder}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-slate-500 text-[14px]">{item.supplier}</span>
                  </td>
                  <td className="px-6 py-4 flex justify-center">
                    {getStatusBadge(item.status)}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="relative h-8 flex items-center justify-end">
                      <button className="p-1.5 text-slate-400 transition-opacity duration-200 group-hover:opacity-0">
                        <MoreVertical size={18} />
                      </button>
                      <button 
                        onClick={() => handleEdit(item)}
                        className="absolute right-0 opacity-0 group-hover:opacity-100 flex items-center gap-1.5 px-2.5 py-1.5 bg-blue-600 text-white text-[11px] font-bold rounded-md hover:bg-blue-700 transition-all shadow-sm active:scale-95"
                      >
                        <Edit size={14} />
                        EDIT
                      </button>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="px-6 py-4 flex items-center justify-between text-sm border-t border-slate-100 bg-slate-50/30">
          <div className="text-slate-500">
            {filteredInventory.length === 0 ? 'No entries found' : `Showing 1 to ${Math.min(filteredInventory.length, 5)} of ${filteredInventory.length} entries`}
          </div>
          <div className="flex items-center gap-1">
             <button className="px-3 py-1.5 border border-slate-200 rounded text-slate-400 font-medium text-[13px] hover:bg-slate-50 transition-colors bg-white mr-1">
                Previous
             </button>
             <button className="w-8 h-8 rounded-md bg-slate-100 text-slate-700 font-medium text-[13px]">1</button>
             <button className="w-8 h-8 rounded-md text-slate-500 hover:bg-slate-50 font-medium text-[13px] transition-colors">2</button>
             <button className="w-8 h-8 rounded-md text-slate-500 hover:bg-slate-50 font-medium text-[13px] transition-colors">3</button>
             <span className="w-8 h-8 flex items-center justify-center text-slate-400">...</span>
             <button className="px-3 py-1.5 border border-slate-200 rounded bg-white text-slate-700 font-medium text-[13px] hover:bg-slate-50 transition-colors ml-1 shadow-sm">
                Next
             </button>
          </div>
        </div>
      </div>

    </PageWrapper>
  );
}
