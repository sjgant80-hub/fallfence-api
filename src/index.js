#!/usr/bin/env node
// fallfence-api · HTTP wrapper around @ai-native-solutions/fallfence-sdk
import express from 'express';
import {
  analyze,
  detectArchetype,
  killShotCheck,
  draftResponses,
  ARCHETYPES,
  TECHNIQUES,
  MATRIX,
  VERSION,
} from '@ai-native-solutions/fallfence-sdk';

const app = express();
app.use(express.json({ limit: '256kb' }));

// CORS — permissive by default; tighten via reverse proxy if needed.
app.use((req, res, next) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  if (req.method === 'OPTIONS') return res.status(204).end();
  next();
});

app.get('/', (req, res) => {
  res.json({
    name: 'fallfence-api',
    version: VERSION,
    endpoints: [
      'GET  /health',
      'POST /analyze          {text, context?, overrideTechnique?, calibrate?}',
      'POST /detect_archetype {text}',
      'POST /kill_shot_check  {text}',
      'POST /draft_responses  {text, technique, context?}',
      'GET  /archetypes',
      'GET  /techniques',
      'GET  /matrix',
    ],
  });
});

app.get('/health', (req, res) => res.json({ ok: true, version: VERSION }));

app.post('/analyze', (req, res) => {
  const { text, context, overrideTechnique, calibrate } = req.body || {};
  if (typeof text !== 'string') return res.status(400).json({ error: 'text (string) required' });
  res.json(analyze(text, { context, overrideTechnique, calibrate }));
});

app.post('/detect_archetype', (req, res) => {
  const { text } = req.body || {};
  if (typeof text !== 'string') return res.status(400).json({ error: 'text (string) required' });
  const r = detectArchetype(text);
  res.json(r ? { key: r.key, label: r.def.label, confidence: r.confidence, field: r.def.field, scores: r.scores } : null);
});

app.post('/kill_shot_check', (req, res) => {
  const { text } = req.body || {};
  if (typeof text !== 'string') return res.status(400).json({ error: 'text (string) required' });
  res.json({ warning: killShotCheck(text) });
});

app.post('/draft_responses', (req, res) => {
  const { text, technique, context } = req.body || {};
  if (typeof text !== 'string' || typeof technique !== 'string') {
    return res.status(400).json({ error: 'text (string) and technique (string) required' });
  }
  const arche = detectArchetype(text);
  res.json(draftResponses(text, arche, technique, context || 'general'));
});

app.get('/archetypes', (req, res) => {
  res.json(Object.fromEntries(
    Object.entries(ARCHETYPES).map(([k, v]) => [k, {
      label: v.label,
      field: v.field,
      fieldWhy: v.fieldWhy,
      technique: v.technique,
      techWhy: v.techWhy,
    }])
  ));
});

app.get('/techniques', (req, res) => res.json(TECHNIQUES));
app.get('/matrix', (req, res) => res.json(MATRIX));

const PORT = Number(process.env.PORT) || 3939;
app.listen(PORT, () => {
  console.log('fallfence-api v' + VERSION + ' · listening on http://localhost:' + PORT);
});
