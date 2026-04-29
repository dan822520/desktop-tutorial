# Protocol-only GitHub Pages 包

这个目录用于**单独建一个 GitHub 仓库**，只发布 protocol 与 skill。

## 包含内容
- `index.html`
- `assets/site.css`
- `downloads/Hydrogel-SKILL.md`
- `downloads/Hydrogel-Research-Protocol.md`
- `downloads/Hydrogel-Research-Protocol.pdf`

## 发布步骤（只上传这个目录）
```bash
cd protocol_site
git init
git add .
git commit -m "init protocol and skill page"
git branch -M main
git remote add origin <你的新仓库URL>
git push -u origin main
```

然后在 GitHub 仓库设置里开启 Pages（Deploy from branch -> `main` / root）。
