const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const hashPassword = async (password) => bcrypt.hash(password, 10);

const comparePassword = async (provided, stored) => bcrypt.compare(provided, stored);

const signToken = (payload, secret, expiresIn) => jwt.sign(payload, secret, { expiresIn });

const register = async ({ name, email, password }, prisma) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    const error = new Error('Email already registered');
    error.status = 409;
    throw error;
  }
  const hashedPassword = await hashPassword(password);
  return prisma.user.create({
    data: { name, email, password: hashedPassword }
  });
};

const login = async ({ email, password }, prisma) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await comparePassword(password, user.password))) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }
  const accessToken = signToken({ userId: user.id }, process.env.ACCESS_TOKEN_SECRET, '15m');
  const refreshToken = signToken({ userId: user.id }, process.env.REFRESH_TOKEN_SECRET, '7d');
  return { accessToken, refreshToken, user };
};

const refresh = async (token, prisma) => {
  try {
    const payload = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) {
      const error = new Error('User not found');
      error.status = 401;
      throw error;
    }
    return signToken({ userId: user.id }, process.env.ACCESS_TOKEN_SECRET, '15m');
  } catch (err) {
    const error = new Error('Invalid refresh token');
    error.status = 401;
    throw error;
  }
};

module.exports = { register, login, refresh };
