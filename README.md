# AI Trading Bot Web v1 — Paper Trading

यह एक browser-based demo simulator है। कोई real exchange connection, AI prediction, live market price, wallet connection या live order execution शामिल नहीं है।

## चलाने का सबसे आसान तरीका
- `index.html`, `style.css`, `app.js` एक ही folder में रखें।
- `index.html` को Chrome में खोलें। बेहतर compatibility के लिए इसे किसी static hosting service पर deploy करें।
- Data उसी browser के localStorage में रहता है; browser data clear करने पर मिट सकता है।

## GitHub Pages पर मुफ्त publish
1. GitHub पर नया public repository बनाएं।
2. इन तीन files को repository के root में upload करें।
3. Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
4. GitHub Pages URL मिलने पर Chrome में खोलें।

## सीमाएँ और सुरक्षा
- सभी balances काल्पनिक हैं।
- Close करने पर अभी P&L शून्य रहता है; market price feed नहीं है।
- Random sample signal केवल UI demo है, AI नहीं।
- Binance Futures, Solana swaps और live orders जानबूझकर शामिल नहीं हैं।
- Exchange API keys, seed phrase या private key कभी इस frontend में न डालें।
