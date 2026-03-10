# Antigravity

Static CV website for Nikolas Roussos.

## Installed tooling check

- `Git` was installed during setup.
- `Python` was already installed.
- `pypdf` was installed to extract content from the source CV PDF.
- `Node.js` was not installed because the Windows installer prompt was canceled, but this project does not require it.

## Run locally

Open PowerShell and run these commands exactly:

```powershell
cd "c:\Users\nic14\OneDrive\Documents\Pelas Studios\Antigravity"
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/index.html
```

If you see a directory listing instead of the website, you started the server from the wrong folder. Run the `cd` command above first, then start the server again.
