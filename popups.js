// ╔══════════════════════════════════════════════════════╗
// ║  MODULE POPUPS — Remplace alert() et confirm()       ║
// ╚══════════════════════════════════════════════════════╝

function showAlert(message, titre = "Information") {
    return new Promise(resolve => {
        const overlay = document.createElement('div');
        overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;`;
        overlay.innerHTML = `
            <div style="background:#0a0d18;border:1px solid #374151;border-radius:16px;padding:24px;max-width:320px;width:100%;text-align:center;box-shadow:0 0 40px rgba(0,0,0,0.8);">
                <div style="font-size:0.7em;color:#6b7280;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;">${titre}</div>
                <div style="font-size:0.88em;color:#f1f5f9;line-height:1.5;margin-bottom:20px;">${message}</div>
                <button id="popupOk" style="width:100%;padding:10px;background:#1f2937;border:1px solid #374151;border-radius:8px;color:white;font-weight:bold;font-size:0.82em;cursor:pointer;">OK</button>
            </div>`;
        document.body.appendChild(overlay);
        overlay.querySelector('#popupOk').onclick = () => { overlay.remove(); resolve(); };
    });
}

function showConfirm(message, titre = "Confirmation") {
    return new Promise(resolve => {
        const overlay = document.createElement('div');
        overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;`;
        overlay.innerHTML = `
            <div style="background:#0a0d18;border:1px solid #374151;border-radius:16px;padding:24px;max-width:320px;width:100%;text-align:center;box-shadow:0 0 40px rgba(0,0,0,0.8);">
                <div style="font-size:0.7em;color:#6b7280;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;">${titre}</div>
                <div style="font-size:0.88em;color:#f1f5f9;line-height:1.5;margin-bottom:20px;">${message}</div>
                <div style="display:flex;gap:10px;">
                    <button id="popupNon" style="flex:1;padding:10px;background:#1f2937;border:1px solid #374151;border-radius:8px;color:#9ca3af;font-weight:bold;font-size:0.82em;cursor:pointer;">Annuler</button>
                    <button id="popupOui" style="flex:1;padding:10px;background:#1f2937;border:1px solid #ef4444;border-radius:8px;color:#ef4444;font-weight:bold;font-size:0.82em;cursor:pointer;">Confirmer</button>
                </div>
            </div>`;
        document.body.appendChild(overlay);
        overlay.querySelector('#popupOui').onclick = () => { overlay.remove(); resolve(true); };
        overlay.querySelector('#popupNon').onclick = () => { overlay.remove(); resolve(false); };
    });
}