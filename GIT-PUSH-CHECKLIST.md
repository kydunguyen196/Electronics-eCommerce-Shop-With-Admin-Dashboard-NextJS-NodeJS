# Git Push Checklist

Use this checklist before every push to keep the repo clean and safe.

## 1. Confirm branch and status
```powershell
git branch --show-current
git status --short
```

## 2. Make sure secrets are not tracked
```powershell
git ls-files | rg "^\\.env$|^server/\\.env$"
```
Expected: no output.

If found:
```powershell
git rm --cached .env server/.env
```

## 3. Make sure logs are not tracked
```powershell
git ls-files | rg "^server/logs/.*\\.log$"
```
Expected: no output.

If found:
```powershell
git rm --cached server/logs/*.log
```

## 4. Run quality checks
```powershell
npm run lint
```

Optional runtime smoke:
```powershell
npm run dev
```

## 5. Review what will be committed
```powershell
git diff --name-only
git diff --staged --name-only
```

## 6. Commit
```powershell
git add -A
git commit -m "Your clear commit message"
```

## 7. Verify remote points to your repo
```powershell
git remote -v
```

Set remote if needed:
```powershell
git remote set-url origin https://github.com/kydunguyen196/Electronics-eCommerce-Shop-With-Admin-Dashboard-NextJS-NodeJS.git
```

## 8. Push
```powershell
git push -u origin <your-branch>
```

## 9. If push fails with SSH publickey
Switch to HTTPS:
```powershell
git remote set-url origin https://github.com/kydunguyen196/Electronics-eCommerce-Shop-With-Admin-Dashboard-NextJS-NodeJS.git
git push -u origin <your-branch>
```
Use GitHub PAT as password.
