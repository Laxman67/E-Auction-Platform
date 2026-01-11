import app from './app.js';
import cloudinary from 'cloudinary';
import { configDotenv } from 'dotenv';
configDotenv({ path: 'backend/config/config.env' });

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_API_NAME || 'dkoomtmso',
  api_key: process.env.CLOUDINARY_API_KEY || '773558781344541',
  api_secret:
    process.env.CLOUDINARY_API_SECRET || '9waiHyWW4f2EFDXB5YZbKTNL5WQ',
});

app.listen(process.env.PORT, () => {
  console.log(`Server listening on port ${process.env.PORT}`);
});
