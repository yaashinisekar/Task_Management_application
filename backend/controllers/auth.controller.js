const authService = require('../services/auth.service');
const { loginSchema, registerSchema } = require('../utils/validation.util');

const register = async (req, res, next) => {
  try {
    const payload = registerSchema.parse(req.body);
    const user = await authService.register(payload, req.app.locals.prisma);
    res.status(201).json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const payload = loginSchema.parse(req.body);
    const { accessToken, refreshToken, user } = await authService.login(payload, req.app.locals.prisma);
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    res.json({ accessToken, user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    next(error);
  }
};

const refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      return res.status(401).json({ message: 'Refresh token missing' });
    }
    const accessToken = await authService.refresh(token, req.app.locals.prisma);
    res.json({ accessToken });
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res) => {
  res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' });
  res.json({ message: 'Logged out' });
};

module.exports = { register, login, refreshToken, logout };
