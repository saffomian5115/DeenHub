# DeenHub: Setup Guide (Windows laptop, offline demo)

## 1. Ek baar ki installation (internet chahiye)
1. **Node.js LTS** (v20 ya v22) install karo. Check: `node -v`
2. **MongoDB Community Server** install karo ("Run as Windows Service" tick rakho) aur **MongoDB Compass**.
   Check: Compass mein `mongodb://127.0.0.1:27017` se connect ho.
3. **MongoDB Database Tools** (backup ke liye `mongodump`/`mongorestore`) install karo aur PATH mein add karo.
4. Project folder `web/` mein terminal kholo:
   ```
   npm install
   copy .env.example .env.local
   ```
5. `.env.local` kholo aur `NEXTAUTH_SECRET` ki jagah 32+ characters ki koi random string likho.
   `MONGODB_URI` aur `NEXTAUTH_URL` waise hi rehne do.

## 2. Data load karna (internet chahiye, sirf pehli baar)
```
npm run seed:names
npm run seed:quran
npm run seed:hadith
```
- Quran 114 surah / 6236 ayah, Hadith 5 books (~29,011), Names 99.
- Cache `data/quran/` aur `node_modules/.cache/deenhub-hadith` mein ban jata hai, is ke baad dobara run offline bhi chalega.
- Check ke liye: `node scripts/seed-quran.mjs --check` aur `node scripts/seed-hadith.mjs --check`
- **Dhyan:** seed dobara chalane se admin ke edits overwrite ho jate hain. Demo ke baad seed mat chalao.

## 3. Admin banana
```
npm run admin
```
Script email aur password poochti hai. Isi se admin panel (`/admin`) mein login hoga.

## 4. Chalana
- Development: `npm run dev`, phir http://localhost:3000
- **Demo ke liye (tez):**
  ```
  npm run build
  npm start
  ```
  Dono ke liye MongoDB service chal rahi ho. Fonts aur audio local hain, is liye demo **internet band** karke bhi chalega.

## 5. Demo se pehle checklist
- [ ] MongoDB service running (Compass connect ho)
- [ ] `npm run build` error ke baghair, phir `npm start`
- [ ] Wifi band karke home, Quran, Hadith, Names (audio), search, login, admin khol kar dekho
- [ ] Admin aur aik normal user ka account tayyar
- [ ] Backup ka aik copy USB / Drive par

## 6. Database backup aur restore
**Backup** (folder `backup/` mein):
```
mongodump --uri="mongodb://127.0.0.1:27017/deenhub" --out=backup
```
**Restore** (nayi / kharab machine par, MongoDB install karke):
```
mongorestore --uri="mongodb://127.0.0.1:27017" --drop backup
```
Ya phir sirf data dobara seed karo (section 2) aur `npm run admin` chalao; lekin is mein users, bookmarks aur admin edits wapas nahi aate, isliye backup behtar hai.
Backup folder ko USB / Google Drive mein rakho.

## 7. Aam masle
| Masla | Hal |
|-------|-----|
| `ECONNREFUSED 127.0.0.1:27017` | MongoDB service start karo (Services -> MongoDB Server -> Start) |
| Login ke baad wapas login par | `NEXTAUTH_SECRET` aur `NEXTAUTH_URL` check karo, server restart |
| Port 3000 masroof | `npm start -- -p 3001` aur `.env.local` mein `NEXTAUTH_URL` bhi badlo |
| Search / pages khali | Seed scripts nahi chali, section 2 dobara |
| `npm run build` ke baad purana UI | `.next` folder delete karke dobara build |
