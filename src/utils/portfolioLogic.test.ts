import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolioData';
import {
  CommandItem,
  filterProjects,
  formatKabulTime,
  generateActivityMatrix,
  getRoleContent,
  searchCommands,
  validateContactForm,
} from './portfolioLogic';

test('filterProjects filters accurately by category and tech stack', () => {
  assert.equal(filterProjects(PROJECTS, 'all', null).length, PROJECTS.length);

  const fintechOnly = filterProjects(PROJECTS, 'fintech', null);
  assert.equal(fintechOnly.length, 1);
  assert.equal(fintechOnly[0].id, 'pamirpay');

  const nodeProjects = filterProjects(PROJECTS, 'all', 'Node.js');
  assert.deepEqual(
    nodeProjects.map((p) => p.id),
    ['pamirpay', 'rahgosha'],
  );

  const combined = filterProjects(PROJECTS, 'logistics', 'Node.js');
  assert.equal(combined.length, 1);
  assert.equal(combined[0].id, 'rahgosha');

  const noMatch = filterProjects(PROJECTS, 'editorial', 'Redis');
  assert.equal(noMatch.length, 0);
});

test('searchCommands matches Dari and English queries cleanly', () => {
  const sampleCommands: CommandItem[] = [
    {
      id: 'proj-pamir',
      title: 'پامیر پی — سیستم پرداخت',
      subtitle: 'فین‌تک',
      section: 'پروژه‌ها',
      keywords: ['pamirpay', 'fintech', 'پرداخت'],
    },
    {
      id: 'act-theme',
      title: 'تغییر حالت شب و روز',
      subtitle: 'تنظیم تم صفحه',
      section: 'اقدامات سریع',
      keywords: ['dark', 'light', 'theme', 'تم'],
    },
  ];

  assert.equal(searchCommands(sampleCommands, '').length, 2);
  assert.equal(searchCommands(sampleCommands, '   ').length, 2);

  const dariMatch = searchCommands(sampleCommands, 'پامیر');
  assert.equal(dariMatch.length, 1);
  assert.equal(dariMatch[0].id, 'proj-pamir');

  const englishMatch = searchCommands(sampleCommands, 'THEME');
  assert.equal(englishMatch.length, 1);
  assert.equal(englishMatch[0].id, 'act-theme');

  assert.equal(searchCommands(sampleCommands, 'ناموجود').length, 0);
});

test('validateContactForm enforces required fields and email format', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    collaborationType: 'پروژه جدید',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const invalidEmail = validateContactForm({
    name: 'احمد ضیا',
    email: 'not-an-email',
    collaborationType: 'همکاری تمام‌وقت',
    message: 'سلام، می‌خواهم درباره یک پروژه وب با شما صحبت کنم.',
  });
  assert.equal(invalidEmail.isValid, false);
  assert.ok(invalidEmail.errors.email);
  assert.equal(invalidEmail.errors.name, undefined);

  const valid = validateContactForm({
    name: 'احمد ضیا',
    email: 'ahmad@example.af',
    collaborationType: 'پروژه جدید',
    message: 'سلام فرهاد جان، برای بازطراحی پلتفرم شرکت ما به کمک شما نیاز داریم.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatKabulTime outputs a non-empty time string for Asia/Kabul', () => {
  const sampleDate = new Date('2026-12-01T10:00:00Z');
  const formatted = formatKabulTime(sampleDate);
  assert.ok(formatted.length >= 4);
  assert.ok(formatted.includes(':'));
});

test('getRoleContent returns distinct tailored headlines per visitor role', () => {
  const general = getRoleContent('general');
  const recruiter = getRoleContent('recruiter');
  const client = getRoleContent('client');
  const engineer = getRoleContent('engineer');

  assert.notEqual(general.headline, recruiter.headline);
  assert.notEqual(client.headline, engineer.headline);
  assert.equal(recruiter.id, 'recruiter');
});

test('generateActivityMatrix builds deterministic 22x7 matrix with positive total commits', () => {
  const first = generateActivityMatrix(22);
  const second = generateActivityMatrix(22);
  assert.equal(first.cells.length, 22 * 7);
  assert.equal(first.totalCommits, second.totalCommits);
  assert.ok(first.totalCommits > 100);
});
