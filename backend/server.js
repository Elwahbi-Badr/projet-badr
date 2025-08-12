const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require('./routes/auth');
const messagesRouter = require('./routes/messages');

require("dotenv").config();



const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

app.use(cookieParser());app.use(express.json());
mongoose.connect('mongodb://localhost:27017/voiture', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connexion à MongoDB réussie'))
.catch((err) => console.error('Erreur de connexion à MongoDB :', err));

const favoritesRouter = require("./routes/favorites");
app.use("/favorites", favoritesRouter);

app.use('/api/admin/clients', require('./routes/adminClients'));
app.use('/api/admin/products', require('./routes/adminProducts'));
app.use('/api/auth', authRoutes);
app.use("/products", require("./routes/products"));
app.use('/api/messages', messagesRouter);

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));
