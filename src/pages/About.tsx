import { useState, useEffect } from 'react';
import { supabase, TeamMember } from '../lib/supabase';
import { Edit, Lock, Unlock, Save, Plus, Trash2, User } from 'lucide-react';
import BackButton from '../components/BackButton';

export default function About() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editingMember, setEditingMember] = useState<Partial<TeamMember> | null>(null);

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const fetchTeamMembers = async () => {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setTeamMembers(data || []);
    } catch (error) {
      console.error('Error fetching team members:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveMember = async (member: Partial<TeamMember>) => {
    try {
      if (member.id) {
        const { error } = await supabase
          .from('team_members')
          .update({
            name: member.name,
            bio: member.bio,
            photo_url: member.photo_url,
          })
          .eq('id', member.id);

        if (error) throw error;
      } else {
        const maxOrder = teamMembers
          .filter(m => m.role === member.role)
          .reduce((max, m) => Math.max(max, m.order_index), 0);

        const { error } = await supabase
          .from('team_members')
          .insert({
            name: member.name || '',
            role: member.role!,
            bio: member.bio || '',
            photo_url: member.photo_url || '',
            order_index: maxOrder + 1,
          });

        if (error) throw error;
      }

      await fetchTeamMembers();
      setEditingMember(null);
    } catch (error) {
      console.error('Error saving team member:', error);
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;

    try {
      const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchTeamMembers();
    } catch (error) {
      console.error('Error deleting team member:', error);
    }
  };

  const getRoleMembers = (role: string) => {
    return teamMembers.filter(m => m.role === role);
  };

  const getRoleTitle = (role: string) => {
    switch (role) {
      case 'doctor': return 'Medical Director';
      case 'rn': return 'Registered Nurses';
      case 'en': return 'Enrolled Nurses';
      case 'admin': return 'Administration';
      default: return '';
    }
  };

  const renderTeamSection = (role: string, maxSlots: number) => {
    const members = getRoleMembers(role);
    const slots = [...members];

    while (slots.length < maxSlots && isEditMode) {
      slots.push({} as TeamMember);
    }

    return (
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-blue-900 mb-8 text-center">
          {getRoleTitle(role)}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {slots.slice(0, maxSlots).map((member, index) => (
            <div key={member.id || `${role}-${index}`} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center relative">
                {member.photo_url ? (
                  <img
                    src={member.photo_url}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={80} className="text-blue-400" />
                )}
                {isEditMode && member.id && (
                  <button
                    onClick={() => handleDeleteMember(member.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
              <div className="p-6">
                {isEditMode ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Name"
                      value={member.name || ''}
                      onChange={(e) => {
                        const updated = teamMembers.map(m =>
                          m.id === member.id ? { ...m, name: e.target.value } : m
                        );
                        setTeamMembers(updated);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <textarea
                      placeholder="Bio"
                      value={member.bio || ''}
                      onChange={(e) => {
                        const updated = teamMembers.map(m =>
                          m.id === member.id ? { ...m, bio: e.target.value } : m
                        );
                        setTeamMembers(updated);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                    />
                    <input
                      type="text"
                      placeholder="Photo URL"
                      value={member.photo_url || ''}
                      onChange={(e) => {
                        const updated = teamMembers.map(m =>
                          m.id === member.id ? { ...m, photo_url: e.target.value } : m
                        );
                        setTeamMembers(updated);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    {member.id && (
                      <button
                        onClick={() => handleSaveMember(member)}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Save size={16} />
                        <span>Save</span>
                      </button>
                    )}
                    {!member.id && (
                      <button
                        onClick={() => handleSaveMember({ ...member, role })}
                        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Plus size={16} />
                        <span>Add Member</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    <h4 className="text-xl font-bold text-blue-900 mb-2">
                      {member.name || 'Available Position'}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {member.bio || 'Position currently available'}
                    </p>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading team information...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2000"
            alt="Mountain landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Meet Our Team
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            Dedicated professionals committed to your healing journey
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <BackButton />
        <div className="flex justify-end mb-8">
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-colors ${
              isEditMode
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isEditMode ? (
              <>
                <Lock size={20} />
                <span>Lock & Save</span>
              </>
            ) : (
              <>
                <Unlock size={20} />
                <span>Edit Team</span>
              </>
            )}
          </button>
        </div>

        <div className="mb-16 text-center">
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our team combines clinical expertise with genuine compassion. We understand that healing from trauma,
            depression, and other mental health challenges requires both advanced treatment and human connection.
          </p>
        </div>

        {renderTeamSection('doctor', 1)}
        {renderTeamSection('rn', 7)}
        {renderTeamSection('en', 7)}
        {renderTeamSection('admin', 7)}
      </div>
    </div>
  );
}
