const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const getMemories = async (userId) => {
    const { data, error } = await supabase
        .from('user_memories')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(5);

    if (error) throw error;
    return data;
};

const addMemory = async (userId, memoryData) => {
    const { data, error } = await supabase
        .from('user_memories')
        .insert([{ user_id: userId, ...memoryData }]);

    if (error) throw error;
    return data;
};

const getGoals = async (userId) => {
    const { data, error } = await supabase
        .from('goals')
        .select('*')
        .eq('user_id', userId)
        .eq('active', true);

    if (error) throw error;
    return data;
};

const upsertUser = async (userId, userData) => {
    const { data, error } = await supabase
        .from('profiles')
        .upsert({ id: userId, ...userData })
        .select();

    if (error) throw error;
    return data[0];
};

const createGoal = async (userId, goalData) => {
    // Deactivate old goals for simplicity in this MVP, or keep them active
    // For now, let's just add a new one
    const { data, error } = await supabase
        .from('goals')
        .insert([{ user_id: userId, ...goalData }])
        .select();

    if (error) throw error;
    return data[0];
};

const getDashboardStats = async (userId) => {
    // Fetch user profile
    const { data: profile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', userId)
        .single();

    // Fetch active goal
    const { data: goals } = await supabase
        .from('goals')
        .select('*')
        .eq('user_id', userId)
        .eq('active', true)
        .limit(1);

    // Fetch recent memories for progress
    const { data: memories } = await supabase
        .from('user_memories')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(5);

    return {
        userName: profile?.full_name || 'User',
        activeGoal: goals?.[0] || null,
        recentMemories: memories || []
    };
};

module.exports = {
    getMemories,
    addMemory,
    getGoals,
    upsertUser,
    createGoal,
    getDashboardStats
};
