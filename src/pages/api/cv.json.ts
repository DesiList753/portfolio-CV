import type { APIRoute } from 'astro';
import cv from '../../../cv.json';

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(cv), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
