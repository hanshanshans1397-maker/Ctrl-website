import './api/_lib/network.js';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleApplySubmission } from './api/_lib/handle-apply.js';
import { handleWorkshopInquiry } from './api/_lib/handle-workshop-inquiry.js';
import { handleEventInquiry } from './api/_lib/handle-event-inquiry.js';
import {
  handleNewsletterPreferences,
  handleNewsletterSubscribe,
  handleNewsletterUnsubscribe,
} from './api/_lib/newsletter.js';
import { handleRunRegisterSubmission } from './api/_lib/handle-run-register.js';
import { handleChallengeRegisterSubmission } from './api/_lib/handle-challenge-register.js';
import { handleCtrlDayRegisterSubmission } from './api/_lib/handle-ctrl-day-register.js';
import { handleLectureRegisterSubmission } from './api/_lib/handle-lecture-register.js';
import { handleInternshipApply } from './api/_lib/handle-internship-apply.js';

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => {
      if (!data) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(data));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function jsonApiDevPlugin(env, routes) {
  return {
    name: 'json-api-dev',
    configureServer(server) {
      for (const route of routes) {
        server.middlewares.use(route.path, async (req, res, next) => {
          if (req.method === 'OPTIONS') {
            res.statusCode = 204;
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
            res.end();
            return;
          }

          if (req.method !== 'POST') {
            next();
            return;
          }

          Object.assign(process.env, env);

          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');

          try {
            const body = await readJsonBody(req);
            const deferred = [];
            const result = await route.handler(body, {
              defer: (promise) => deferred.push(promise),
            });
            res.statusCode = 200;
            res.end(JSON.stringify(result));
            for (const promise of deferred) {
              promise.catch((error) => {
                console.error(`[dev${route.path}] deferred`, error);
              });
            }
          } catch (error) {
            if (error.status === 400 || error.status === 409) {
              res.statusCode = error.status;
              res.end(
                JSON.stringify({
                  error: error.message,
                  fields: error.fields,
                  code: error.code,
                }),
              );
              return;
            }
            console.error(`[dev${route.path}]`, error);
            res.statusCode = 500;
            res.end(JSON.stringify({ error: route.errorMessage }));
          }
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      jsonApiDevPlugin(env, [
        {
          path: '/api/apply',
          handler: handleApplySubmission,
          errorMessage: 'Failed to send email',
        },
        {
          path: '/api/workshop-inquiry',
          handler: handleWorkshopInquiry,
          errorMessage: 'Failed to send email',
        },
        {
          path: '/api/event-inquiry',
          handler: handleEventInquiry,
          errorMessage: 'Failed to send email',
        },
        {
          path: '/api/run-register',
          handler: handleRunRegisterSubmission,
          errorMessage: 'Failed to save registration',
        },
        {
          path: '/api/challenge-register',
          handler: handleChallengeRegisterSubmission,
          errorMessage: 'Failed to save registration',
        },
        {
          path: '/api/ctrl-day-register',
          handler: handleCtrlDayRegisterSubmission,
          errorMessage: 'Failed to save registration',
        },
        {
          path: '/api/lecture-register',
          handler: handleLectureRegisterSubmission,
          errorMessage: 'Failed to save registration',
        },
        {
          path: '/api/internship-apply',
          handler: handleInternshipApply,
          errorMessage: 'Failed to send application',
        },
        {
          path: '/api/newsletter/subscribe',
          handler: handleNewsletterSubscribe,
          errorMessage: 'Could not save',
        },
        {
          path: '/api/newsletter/unsubscribe',
          handler: handleNewsletterUnsubscribe,
          errorMessage: 'Could not unsubscribe',
        },
        {
          path: '/api/newsletter/preferences',
          handler: handleNewsletterPreferences,
          errorMessage: 'Could not save',
        },
      ]),
    ],
  };
});

