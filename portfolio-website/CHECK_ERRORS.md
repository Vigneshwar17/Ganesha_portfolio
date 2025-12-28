# Common Issues and Solutions

## If the page is blank or not loading:

1. **Check browser console** (F12) for errors
2. **Check terminal** where `npm run dev` is running for errors
3. **Verify the dev server is running** - you should see a localhost URL

## Common Errors:

### 1. Image Import Errors
- **Fixed**: Images are now properly imported as modules
- If you still see image errors, check that all image files exist in `src/assets/`

### 2. GSAP ScrollTrigger Errors
- ScrollTrigger is registered in multiple components (this is fine)
- If you see "ScrollTrigger is not defined", make sure GSAP is installed: `npm install`

### 3. Tailwind CSS Classes Not Working
- **Fixed**: Added `text-text-secondary` to Tailwind config
- If styles aren't applying, restart the dev server

### 4. Module Not Found Errors
- Run: `npm install` to ensure all dependencies are installed

## To Debug:

1. Open browser DevTools (F12)
2. Check Console tab for red errors
3. Check Network tab to see if files are loading
4. Share the exact error message you see

## Quick Fixes:

```bash
# Reinstall dependencies
cd portfolio-website
npm install

# Clear cache and restart
rm -rf node_modules/.vite
npm run dev
```

