import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import { chatWithYojanaMitra, discoverSchemesWithGemini } from './server/geminiService.ts';
import { OFFICIAL_SCHEME_REGISTRY } from './server/schemeRegistry.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const DiscoverRequestSchema = z.object({
  language: z.enum(['en', 'hi', 'bn']).default('en'),
  query: z.string().max(2000).default(''),
  focusCategory: z.string().max(120).optional(),
  profile: z.record(z.string(), z.unknown()).default({}),
});

const ChatRequestSchema = z.object({
  language: z.enum(['en', 'hi', 'bn']).default('en'),
  message: z.string().min(1).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(3000),
      })
    )
    .max(20)
    .default([]),
  profile: z.record(z.string(), z.unknown()).default({}),
  activeSchemes: z.array(z.any()).max(10).default([]),
});

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const key = process.env.GEMINI_API_KEY?.trim();
    const geminiConfigured = Boolean(key && key !== 'MY_GEMINI_API_KEY');
    res.json({
      status: 'ok',
      geminiConfigured,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/schemes/registry', (_req, res) => {
    const publicRegistry = OFFICIAL_SCHEME_REGISTRY.map((s) => ({
      id: s.id,
      official_name_en: s.official_name_en,
      level: s.level,
      state: s.state,
      authority: s.authority,
      category: s.category,
      short_description: s.short_description,
      benefit_summary: s.benefit_summary,
      financial_assistance_verified: s.financial_assistance_verified,
      criteria_summary: s.criteria_summary,
      exclusions: s.exclusions,
      documents_required: s.documents_required,
      application_mode: s.application_mode,
      application_steps: s.application_steps,
      source_url: s.source_url,
      source_title: s.source_title,
      source_authority: s.source_authority,
      overlap_restrictions: s.overlap_restrictions,
      helpdesk_info: s.helpdesk_info,
    }));
    res.json({ schemes: publicRegistry });
  });

  app.post('/api/schemes/discover', async (req, res) => {
    const parsed = DiscoverRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid discovery request parameters.',
        details: parsed.error.flatten(),
      });
      return;
    }

    try {
      const result = await discoverSchemesWithGemini({
        profile: parsed.data.profile as any,
        query: parsed.data.query,
        language: parsed.data.language,
        focusCategory: parsed.data.focusCategory,
      });
      res.json(result);
    } catch (err: any) {
      const message = err instanceof Error ? err.message : 'Unexpected discovery failure';
      res.status(500).json({
        error: 'Unable to complete scheme discovery right now. Please try again.',
        detail: message,
      });
    }
  });

  app.post('/api/schemes/chat', async (req, res) => {
    const parsed = ChatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid chat message payload.',
      });
      return;
    }

    try {
      const result = await chatWithYojanaMitra({
        message: parsed.data.message,
        history: parsed.data.history,
        profile: parsed.data.profile as any,
        activeSchemes: parsed.data.activeSchemes as any,
        language: parsed.data.language,
      });
      res.json(result);
    } catch (err: any) {
      const message = err instanceof Error ? err.message : 'Chat assistant error';
      res.status(500).json({
        error: 'Could not reach the AI assistant right now. Please retry.',
        detail: message,
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`YojanaMitra server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
