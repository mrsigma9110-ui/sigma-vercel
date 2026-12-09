SIGMA MD - Vercel website

1) Is folder ko GitHub repo mein push karo (ya `vercel --prod`).
2) Vercel -> Add New Project -> repo chuno. Koi setting badalni nahi.
3) Bot host karne ke baad SIRF public/config.js mein SIGMA_API ka https link daalo aur redeploy karo.
   Saare servers apne aap load ho jayenge. Link khali ho to "Bot link not set" dikhta hai.
4) Bot server ke CORS/ALLOWED_ORIGINS mein website ka exact domain allow hona chahiye.
   Agar website par "Bot server not reachable" aaye to link ya CORS check karo.
