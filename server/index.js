import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'invest_platform_secret_key_2026';

mongoose.connect('mongodb://127.0.0.1:27017/invest-platform')
  .then(() => console.log('✅ MongoDB (invest-platform) подключена'))
  .catch((err) => console.error('❌ Ошибка MongoDB:', err));

// 1. Модель биржевого актива (Акции, Облигации, ETF)
const assetSchema = new mongoose.Schema({
  ticker: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, enum: ['stocks', 'bonds', 'etf'], default: 'stocks' },
  price: { type: Number, required: true },
  changePercent: { type: Number, default: 0 },
  yieldForecast: { type: String, default: '15–22%' }
});

// 2. Модель инвестора с портфелем и историей сделок
const investorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  balance: { type: Number, default: 50000 }, // Стартовый демо-счёт 50 000 ₽
  portfolio: [
    {
      ticker: String,
      name: String,
      quantity: Number,
      avgPrice: Number
    }
  ],
  transactions: [
    {
      type: { type: String }, // 'deposit' | 'buy' | 'sell'
      title: String,
      amount: Number,
      date: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

// 3. Модель заявки на открытие счёта с лендинга
const leadSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  email: String,
  strategy: String
}, { timestamps: true });

const Asset = mongoose.model('Asset', assetSchema);
const Investor = mongoose.model('Investor', investorSchema);
const Lead = mongoose.model('Lead', leadSchema);

// Получить список активов (автоматически создаём 8 бумаг, если база пуста)
app.get('/api/assets', async (req, res) => {
  try {
    let assets = await Asset.find();
    if (assets.length === 0) {
      assets = await Asset.insertMany([
        { ticker: 'SBER', name: 'Сбербанк (ао)', category: 'stocks', price: 312.5, changePercent: 2.4, yieldForecast: '18–24%' },
        { ticker: 'YDEX', name: 'Яндекс МКПАО', category: 'stocks', price: 4180, changePercent: 3.8, yieldForecast: '22–30%' },
        { ticker: 'LKOH', name: 'ЛУКОЙЛ', category: 'stocks', price: 7450, changePercent: 1.5, yieldForecast: '16–20%' },
        { ticker: 'GAZP', name: 'Газпром', category: 'stocks', price: 164.2, changePercent: -0.8, yieldForecast: '12–15%' },
        { ticker: 'TCSG', name: 'Т-Технологии', category: 'stocks', price: 3290, changePercent: 4.1, yieldForecast: '25–30%' },
        { ticker: 'OFZ26238', name: 'ОФЗ 26238 (Гособлигации)', category: 'bonds', price: 615, changePercent: 0.4, yieldForecast: '15.5%' },
        { ticker: 'LQDT', name: 'Фонд Денежный рынок (ETF)', category: 'etf', price: 1.48, changePercent: 0.06, yieldForecast: '19.2%' },
        { ticker: 'TMOS', name: 'Фонд Индекс МосБиржи (ETF)', category: 'etf', price: 6.85, changePercent: 1.9, yieldForecast: '20%' }
      ]);
    }
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка загрузки котировок' });
  }
});

// Регистрация / Быстрое открытие брокерского счёта
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await Investor.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Инвестор с таким email уже зарегистрирован' });

    const passwordHash = await bcrypt.hash(password, 8);
    const user = await Investor.create({
      name,
      email,
      passwordHash,
      balance: 50000,
      transactions: [{ type: 'deposit', title: 'Бонусное пополнение при открытии счёта', amount: 50000 }]
    });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка регистрации' });
  }
});

// Вход в личный кабинет
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Investor.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Неверный email или пароль' });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(400).json({ message: 'Неверный email или пароль' });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: 'Ошибка входа' });
  }
});

// Получить актуальные данные профиля инвестора
app.get('/api/investor/:id', async (req, res) => {
  try {
    const user = await Investor.findById(req.params.id).select('-passwordHash');
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: 'Профиль не найден' });
  }
});

// Пополнить брокерский счёт
app.post('/api/investor/:id/deposit', async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    const user = await Investor.findById(req.params.id);
    user.balance += amount;
    user.transactions.unshift({ type: 'deposit', title: 'Пополнение брокерского счёта', amount });
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка пополнения' });
  }
});

// Купить или продать актив
app.post('/api/investor/:id/trade', async (req, res) => {
  try {
    const { ticker, name, price, quantity, action } = req.body; // action: 'buy' | 'sell'
    const qty = Number(quantity);
    const total = Number((price * qty).toFixed(2));
    const user = await Investor.findById(req.params.id);

    const existingIndex = user.portfolio.findIndex((p) => p.ticker === ticker);

    if (action === 'buy') {
      if (user.balance < total) {
        return res.status(400).json({ message: 'Недостаточно средств на счёте' });
      }
      user.balance = Number((user.balance - total).toFixed(2));

      if (existingIndex > -1) {
        const old = user.portfolio[existingIndex];
        const newQty = old.quantity + qty;
        old.avgPrice = Number(((old.avgPrice * old.quantity + total) / newQty).toFixed(2));
        old.quantity = newQty;
      } else {
        user.portfolio.push({ ticker, name, quantity: qty, avgPrice: price });
      }
      user.transactions.unshift({ type: 'buy', title: `Покупка ${name} (${qty} шт.)`, amount: -total });
    } else if (action === 'sell') {
      if (existingIndex === -1 || user.portfolio[existingIndex].quantity < qty) {
        return res.status(400).json({ message: 'Недостаточно бумаг в портфеле' });
      }
      user.balance = Number((user.balance + total).toFixed(2));
      user.portfolio[existingIndex].quantity -= qty;
      if (user.portfolio[existingIndex].quantity === 0) {
        user.portfolio.splice(existingIndex, 1);
      }
      user.transactions.unshift({ type: 'sell', title: `Продажа ${name} (${qty} шт.)`, amount: total });
    }

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка проведения сделки' });
  }
});

// Сохранить заявку на открытие счёта с главной страницы
app.post('/api/leads', async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка отправки заявки' });
  }
});

// Симуляция нового торгового дня (живое изменение котировок)
app.post('/api/assets/simulate', async (req, res) => {
  try {
    const assets = await Asset.find();
    for (const asset of assets) {
      const deltaPercent = Number(((Math.random() * 6.3) - 2.5).toFixed(2));
      const newPrice = Math.max(1, Number((asset.price * (1 + deltaPercent / 100)).toFixed(2)));
      asset.price = newPrice;
      asset.changePercent = deltaPercent;
      await asset.save();
    }
    const updated = await Asset.find();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка симуляции рынка' });
  }
});

// Получить все заявки с главной страницы
app.get('/api/leads', async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка загрузки заявок' });
  }
});


app.listen(4000, () => {
  console.log('🚀 Сервер Invest Platform запущен на http://localhost:4000');
});
