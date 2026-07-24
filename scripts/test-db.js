const { Client } = require('pg');
const client = new Client({
  connectionString: "postgresql://postgres.tuujorhndbjsryyfxlgb:LogitrixMadha786@aws-1-ap-south-1.pooler.supabase.com:6543/postgres",
  ssl: {
    rejectUnauthorized: false
  }
});

client.connect()
  .then(() => {
    console.log('✅ Connection successful!');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Connection error:', err.message);
    process.exit(1);
  });
