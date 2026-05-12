import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL, 
  process.env.SUPABASE_SERVICE_ROLE_KEY, 
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

async function createAdmin() {
  console.log('⏳ Creating admin user in Supabase Auth...');
  
  const { data: user, error } = await supabase.auth.admin.createUser({
    email: 'admin@autorent.com',
    password: 'password123',
    email_confirm: true,
    user_metadata: { 
      full_name: 'Super Admin', 
      phone_number: '081234567890' 
    }
  });

  if (error) {
    console.error('❌ Error creating user:', error.message);
    return;
  }

  console.log('✅ User created successfully in auth.users!');
  console.log('⏳ Updating role to admin in profiles table...');

  // Upsert to profiles table to ensure role is admin
  const { error: profileError } = await supabase
    .from('profiles')
    .upsert({ 
      id: user.user.id, 
      full_name: 'Super Admin', 
      phone_number: '081234567890', 
      role: 'admin' 
    });

  if (profileError) {
    console.error('❌ Error updating profile role:', profileError.message);
  } else {
    console.log('✅ Successfully set user as admin!');
    console.log('\n======================================');
    console.log('🔑 ADMIN LOGIN CREDENTIALS');
    console.log('Email   : admin@autorent.com');
    console.log('Password: password123');
    console.log('======================================\n');
  }
}

createAdmin();
