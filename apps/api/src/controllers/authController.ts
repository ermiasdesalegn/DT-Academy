import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { USER_ROLES, type ILoginRequest, type IRegisterRequest, type UserRole } from '@dt-academy/types';
import { prisma } from '../lib/prisma';
import { env } from '../config/env';
import { toAuthUser } from '../utils/toAuthUser';

const REGISTER_ALLOWED: UserRole[] = ['DIRECTOR', 'IT_ADMIN', 'MANAGER', 'TEACHER'];

function signToken(id: string, role: UserRole): string {
  const options: SignOptions = { expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'] };
  return jwt.sign({ id, role }, env.jwtSecret, options);
}

export async function register(req: Request, res: Response): Promise<void> {
  const { name, email, password, role, phone } = req.body as IRegisterRequest;

  if (!name || !email || !password || !role) {
    res.status(400).json({ message: 'name, email, password, and role are required' });
    return;
  }

  if (!USER_ROLES.includes(role) || !REGISTER_ALLOWED.includes(role)) {
    res.status(400).json({ message: 'Office can only create staff accounts here' });
    return;
  }

  const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (existing) {
    res.status(409).json({ message: 'Email already registered' });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: {
      name,
      email: email.toLowerCase(),
      passwordHash,
      role,
      phone,
      isActive: true,
    },
  });

  res.status(201).json({ user: toAuthUser(user) });
}

export async function login(req: Request, res: Response): Promise<void> {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';

  if (!email || !password) {
    res.status(400).json({ message: 'email and password are required' });
    return;
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  if (!user.isActive) {
    res.status(403).json({ message: 'Account is inactive' });
    return;
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const token = signToken(user.id, user.role);
  res.json({ token, user: toAuthUser(user) });
}

export async function me(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: 'Authentication required' });
    return;
  }

  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }
  if (!user.isActive) {
    res.status(403).json({ message: 'Account is inactive' });
    return;
  }

  res.json({ user: toAuthUser(user) });
}

/** Signed-in users change their own password, after confirming the current one. */
export async function changeOwnPassword(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: 'Authentication required' });
    return;
  }
  const body = (req.body ?? {}) as { currentPassword?: unknown; newPassword?: unknown };
  const current = typeof body.currentPassword === 'string' ? body.currentPassword : '';
  const next = typeof body.newPassword === 'string' ? body.newPassword.trim() : '';
  if (next.length < 10) {
    res.status(400).json({ message: 'Use at least 10 characters for the new password.' });
    return;
  }
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user || !user.isActive) {
    res.status(403).json({ message: 'Account is inactive' });
    return;
  }
  if (!(await bcrypt.compare(current, user.passwordHash))) {
    res.status(400).json({ message: 'Your current password is not right.' });
    return;
  }
  if (await bcrypt.compare(next, user.passwordHash)) {
    res.status(400).json({ message: 'Choose a password different from the current one.' });
    return;
  }
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(next, 12) } });
  res.json({ ok: true });
}

export { REGISTER_ALLOWED };
