const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://Preeti:preeti@cluster0.rndnsdt.mongodb.net/?appName=Cluster0')
  .then(async () => {
    try {
      const db = mongoose.connection.db;
      const workspaces = await db.collection('workspaces').find().toArray();
      let migrated = 0;
      for (const w of workspaces) {
        let needsUpdate = false;
        const updateDoc = { $set: {} };

        // Fix admin
        if (w.admin && typeof w.admin === 'object' && w.admin.userId) {
          updateDoc.$set.admin = new mongoose.Types.ObjectId(w.admin.userId);
          needsUpdate = true;
        }

        // Fix members
        if (w.members && Array.isArray(w.members)) {
          const newMembers = w.members.map(m => {
            if (m && typeof m === 'object' && m.userId) {
              needsUpdate = true;
              return new mongoose.Types.ObjectId(m.userId);
            }
            return m;
          });
          if (needsUpdate) {
            updateDoc.$set.members = newMembers;
          }
        }

        if (needsUpdate) {
          await db.collection('workspaces').updateOne({ _id: w._id }, updateDoc);
          migrated++;
          console.log('Migrated workspace:', w.name);
        }
      }
      console.log('Total migrated:', migrated);
    } catch(e) {
      console.error('Migration Error:', e.message);
    }
    process.exit(0);
  })
  .catch(err => console.log('DB Connect Error', err));
