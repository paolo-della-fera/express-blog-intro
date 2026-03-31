const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const posts = [
    {
        id: 1,
        title: 'Benvenuto al mio blog',
        content: 'Questo è il primo post del mio blog. Qui iniziamo il nostro viaggio.',
        image: '/images/post1.svg',
        tags: ['intro', 'welcome']
    },
    {
        id: 2,
        title: 'Imparare Express',
        content: 'Oggi vediamo come creare una semplice app con Express.',
        image: '/images/post2.svg',
        tags: ['node', 'express']
    },
    {
        id: 3,
        title: 'Gestire le rotte',
        content: 'Le rotte sono il cuore di una web app. /bacheca mostrerà i post.',
        image: '/images/post3.svg',
        tags: ['routing', 'http']
    },
    {
        id: 4,
        title: 'Asset Statici',
        content: 'Configuriamo `express.static()` per servire immagini e CSS.',
        image: '/images/post4.svg',
        tags: ['static', 'assets']
    },
    {
        id: 5,
        title: 'Prossimi passi',
        content: 'Aggiungeremo funzionalità come CRUD, template engine e persistenza.',
        image: '/images/post5.svg',
        tags: ['roadmap', 'features']
    }
];

app.get('/', (req, res) => {
    res.send('Server del mio blog');
});

app.get('/bacheca', (req, res) => {
    res.json({ posts });
});

app.listen(PORT, () => {
    console.log(`Server del mio blog in ascolto sulla porta http://127.0.0.1:${PORT}`);
});
