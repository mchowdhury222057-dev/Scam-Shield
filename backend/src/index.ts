import 'dotenv/config';
import { env } from './config/env';
import { createApp } from './app';

createApp().listen(env.PORT, () => {
  console.info(`[api] ScamShield backend listening on http://localhost:${env.PORT}`);
});
