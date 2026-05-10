# Deploy pe Netlify

Aplicația folosește Netlify Functions și Netlify Blobs pentru sincronizarea bifelor.

## Pași

1. Urcă schimbările în repo.
2. În Netlify, alege **Add new site** și conectează repo-ul.
3. Lasă setările implicite. Fișierul `netlify.toml` spune deja că site-ul se publică din rădăcina repo-ului și că funcțiile sunt în `netlify/functions`.
4. După deploy, folosește linkul Netlify.

Bifele se salvează în Netlify Blobs prin `/.netlify/functions/state`. Oricine intră pe același link Netlify va vedea aceleași date.

Pentru test local, rulează:

```sh
npm install
npm run dev
```

`npm run dev` pornește Netlify Dev prin `npx`, ca să ai și funcția `/.netlify/functions/state` disponibilă local.
