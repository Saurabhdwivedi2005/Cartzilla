# Cartzilla Git Push Script
git init
git remote remove origin 2>$null
git remote add origin https://github.com/Saurabhdwivedi2005/Cartzilla.git
git branch -M main
git add .
git commit -m "Initial commit: Cartzilla full-stack MERN e-commerce platform"
git push -u origin main
