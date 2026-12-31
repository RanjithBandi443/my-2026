import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Runs api/ask.ts during `npm run dev`, so the same function works locally and on Vercel.
function localApi(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/ask', async (req, res) => {
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(c as Buffer);
        const { POST } = await server.ssrLoadModule('/api/ask.ts');
        const reply: Response = await POST(
          new Request('http://localhost/api/ask', { method: 'POST', body: Buffer.concat(chunks).toString() }),
        );
        res.statusCode = reply.status;
        res.setHeader('content-type', 'application/json');
        res.end(await reply.text());
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), 'GEMINI'));
  return { plugins: [react(), localApi(), ...(mode === 'draft' ? [viteSingleFile()] : [])] };
});
