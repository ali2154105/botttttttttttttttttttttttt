Replit Setup (Ready)
1. Upload this project to Replit (Import from GitHub or upload files).
2. In the Replit Secrets (Environment variables) add:
   - TOKEN = <your discord bot token>
3. Open the Replit Shell and run:
   npm install
   npm start
   (Replit will run `npm start` automatically when you press Run)
4. To keep it 24/7: create an UptimeRobot monitor (HTTP) pointing to:
   https://<your-repl-name>.<your-username>.repl.co/
   and ping every 5 minutes.
