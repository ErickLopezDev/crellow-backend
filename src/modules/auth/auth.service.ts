import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../../models/User';
import { RegisterSchemaType, LoginSchemaType, RefreshTokenSchemaType } from '../../schemas';

export class AuthService {
  static async register(data: RegisterSchemaType) {
    const { name, email, password } = data;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error('Email already in use');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    return { id: user._id, name, email, createdAt: user.createdAt };
  }

  static async login(data: LoginSchemaType) {
    const { email, password } = data;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new Error('Invalid credentials');
    }
    const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET || 'refresh-secret', { expiresIn: '7d' });
    user.refreshTokens.push({ token: refreshToken, createdAt: new Date(Date.now()) ,expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });
    await user.save();
    return { accessToken, refreshToken };
  }

  static async refreshToken(data: RefreshTokenSchemaType) {
    const { refreshToken } = data;
    try {
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'refresh-secret');
      const user = await User.findById((decoded as any).id);
      if (!user || !user.refreshTokens.some((rt) => rt.token === refreshToken && rt.expiresAt > new Date())) {
        throw new Error('Invalid or expired refresh token');
      }
      const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });
      const newRefreshToken = jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET || 'refresh-secret', { expiresIn: '7d' });
      user.refreshTokens = user.refreshTokens.filter((rt) => rt.token !== refreshToken);
      user.refreshTokens.push({ token: newRefreshToken, createdAt: new Date(Date.now()), expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });
      await user.save();
      return { accessToken, refreshToken: newRefreshToken };
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }

  static async logout(data: RefreshTokenSchemaType) {
    const { refreshToken } = data;
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'refresh-secret');
    const user = await User.findById((decoded as any).id);
    if (user) {
      user.refreshTokens = user.refreshTokens.filter((rt) => rt.token !== refreshToken);
      await user.save();
    }
    return { message: 'Sesión cerrada' };
  }
}