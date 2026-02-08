
import React, { useState } from 'react';
import { Project } from '../types';
import { DEPARTMENTS, MOCK_PROJECTS, MOCK_USER } from '../constants';

export const ProjectCenter: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [activeDept, setActiveDept] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDept, setNewDept] = useState(DEPARTMENTS[0]);

  const openAddModal = () => {
    setEditingProject(null);
    setNewTitle('');
    setNewDesc('');
    setNewDept(DEPARTMENTS[0]);
    setIsModalOpen(true);
  };

  const openEditModal = (project: Project) => {
    setEditingProject(project);
    setNewTitle(project.title);
    setNewDesc(project.description);
    setNewDept(project.department);
    setIsModalOpen(true);
  };

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProject) {
      // Edit existing
      setProjects(projects.map(p => p.id === editingProject.id ? {
        ...p,
        title: newTitle,
        description: newDesc,
        department: newDept
      } : p));
    } else {
      // Create new
      const p: Project = {
        id: `p-${Date.now()}`,
        title: newTitle,
        description: newDesc,
        department: newDept,
        status: 'pending',
        addedBy: MOCK_USER.name,
        priority: 'medium'
      };
      setProjects([p, ...projects]);
    }
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const deleteProject = (id: string) => {
    if (window.confirm('Are you sure you want to permanently remove this initiative?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const updateStatus = (id: string, status: Project['status']) => {
    setProjects(projects.map(p => p.id === id ? { ...p, status } : p));
  };

  const filtered = activeDept === 'All' 
    ? projects 
    : projects.filter(p => p.department === activeDept);

  return (
    <div className="glass rounded-[2rem] p-8 border-white/5 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-black text-white tracking-tight">Project Forge</h3>
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mt-1">Cross-Department Initiatives</p>
        </div>
        
        <button 
          onClick={openAddModal}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
        >
          New Project
        </button>
      </div>

      {/* Department Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {['All', ...DEPARTMENTS].map(dept => (
          <button
            key={dept}
            onClick={() => setActiveDept(dept)}
            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
              activeDept === dept 
              ? 'bg-white text-gray-950 shadow-xl' 
              : 'bg-white/5 text-gray-500 hover:bg-white/10 hover:text-white'
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(project => (
          <div key={project.id} className="group glass p-6 rounded-2xl border-white/5 hover:border-white/20 transition-all flex flex-col justify-between h-full relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[40px] opacity-10 rounded-full ${project.status === 'done' ? 'bg-green-500' : 'bg-indigo-500'}`} />
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                  {project.department}
                </span>
                <div className="flex items-center gap-2">
                  <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                    project.status === 'done' ? 'text-green-400 bg-green-400/10' : 
                    project.status === 'in-progress' ? 'text-blue-400 bg-blue-400/10' : 'text-orange-400 bg-orange-400/10'
                  }`}>
                    {project.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
              <h4 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-indigo-400 transition-colors">{project.title}</h4>
              <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed mb-6">{project.description}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-[10px] font-black text-indigo-400 uppercase">
                  {project.addedBy.charAt(0)}
                </div>
                <span className="text-[10px] font-bold text-gray-500 tracking-tight">{project.addedBy}</span>
              </div>
              
              <div className="flex gap-1.5">
                <button 
                  onClick={() => openEditModal(project)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all active:scale-90"
                  title="Edit Project"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                </button>
                
                {project.status !== 'done' ? (
                  <button 
                    onClick={() => updateStatus(project.id, 'done')}
                    className="p-2 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-500 transition-all active:scale-90"
                    title="Mark as Done"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  </button>
                ) : (
                  <button 
                    onClick={() => updateStatus(project.id, 'pending')}
                    className="p-2 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 transition-all active:scale-90"
                    title="Reopen"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  </button>
                )}

                <button 
                  onClick={() => deleteProject(project.id)}
                  className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-all active:scale-90"
                  title="Remove Project"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
             <span className="text-gray-600 text-xs font-black uppercase tracking-[0.4em]">No active initiatives found</span>
          </div>
        )}
      </div>

      {/* Forge Modal (Add/Edit) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="glass w-full max-w-lg p-10 rounded-[3rem] border-white/10 shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-2xl font-black text-white mb-8 tracking-tight">
              {editingProject ? 'Refine Initiative' : 'Launch Initiative'}
            </h3>
            <form onSubmit={handleProjectSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Title</label>
                <input 
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all"
                  placeholder="Sync Protocol v2.0"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Description</label>
                <textarea 
                  required
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all resize-none"
                  placeholder="Brief overview of the mission..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Department</label>
                <select 
                  value={newDept}
                  onChange={e => setNewDept(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all"
                >
                  {DEPARTMENTS.map(d => <option key={d} value={d} className="bg-gray-900">{d}</option>)}
                </select>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="submit"
                  className="flex-1 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-black uppercase tracking-widest transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.98]"
                >
                  {editingProject ? 'Apply Changes' : 'Confirm Launch'}
                </button>
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-4 rounded-2xl border border-white/10 text-white text-[11px] font-black uppercase tracking-widest hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
