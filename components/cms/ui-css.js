// CSS for CMS UI that is injected only when needed (editor / admin), so normal visitors never download it.
export const SHARED_CSS = `
.cmsx-modal-bg{position:fixed;inset:0;z-index:2147483600;background:rgba(12,10,18,.55);backdrop-filter:blur(3px);display:grid;place-items:center;padding:16px;font:14px/1.45 Inter,system-ui,-apple-system,sans-serif;color:#1d1a24}
.cmsx-modal{background:#fff;border-radius:16px;width:min(560px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;box-shadow:0 30px 80px -20px rgba(0,0,0,.5);overflow:hidden}
.cmsx-modal.wide{width:min(980px,100%)}
.cmsx-modal-head{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid #eee;font-size:15px}
.cmsx-modal-body{padding:18px;overflow:auto;flex:1}
.cmsx-modal-foot{padding:12px 18px;border-top:1px solid #eee;display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
.cmsx-x{border:0;background:#f2f0f5;width:30px;height:30px;border-radius:8px;font-size:20px;line-height:1;cursor:pointer;color:#333}
.cmsx-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid #dcd7e3;background:#fff;color:#1d1a24;border-radius:9px;padding:8px 13px;font:600 13px/1.2 Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none;white-space:nowrap}
.cmsx-btn:hover{background:#f6f3fa}
.cmsx-btn:disabled{opacity:.5;cursor:default}
.cmsx-btn.primary{background:#7b2cbf;border-color:#7b2cbf;color:#fff}
.cmsx-btn.primary:hover{background:#6a22a8}
.cmsx-btn.danger{color:#c0262d;border-color:#f1c9cb}
.cmsx-btn.danger:hover{background:#fdeeee}
.cmsx-btn.sm{padding:5px 9px;font-size:12px;border-radius:7px}
.cmsx-input,.cmsx-textarea,.cmsx-select{width:100%;box-sizing:border-box;border:1px solid #dcd7e3;border-radius:9px;padding:8px 10px;font:13px/1.4 Inter,system-ui,sans-serif;color:#1d1a24;background:#fff;outline:none}
.cmsx-input:focus,.cmsx-textarea:focus,.cmsx-select:focus{border-color:#7b2cbf;box-shadow:0 0 0 3px rgba(123,44,191,.15)}
.cmsx-textarea{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;min-height:340px;resize:vertical;tab-size:2;white-space:pre}
.cmsx-label{display:block;font-size:11.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#7a7385;margin:16px 0 8px}
.cmsx-muted{color:#7a7385;font-size:13px}
.cmsx-err{color:#c0262d;background:#fdeeee;border-radius:8px;padding:8px 10px;font-size:13px}
.cmsx-drop{display:flex;align-items:center;gap:12px;flex-wrap:wrap;border:2px dashed #dcd7e3;border-radius:12px;padding:14px;color:#7a7385;font-size:13px}
.cmsx-url-row{display:flex;gap:8px;margin-top:12px}
.cmsx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.cmsx-thumb{border:1px solid #e6e1ec;background:#faf9fc;border-radius:10px;padding:6px;cursor:pointer;display:flex;flex-direction:column;gap:4px;text-align:left}
.cmsx-thumb:hover{border-color:#7b2cbf}
.cmsx-thumb img{width:100%;height:90px;object-fit:contain;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/14px 14px;border-radius:6px}
.cmsx-thumb small{font-size:11px;color:#7a7385;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cmsx-toast{position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483647;background:#16131d;color:#fff;padding:10px 16px;border-radius:10px;font:600 13px Inter,system-ui,sans-serif;box-shadow:0 10px 30px -8px rgba(0,0,0,.5)}
.cmsx-toast.err{background:#c0262d}
`;

export const EDITOR_CSS = `
body.cms-editing{padding-bottom:90px}
.cms-editing [data-cms-region] .reveal,.cms-editing [data-cms-region] .load-in{opacity:1!important;transform:none!important}
.cms-editing [data-cms-region] [hidden]{display:block!important;opacity:.45;outline:2px dashed #f59e0b;outline-offset:2px}
.cms-editing [contenteditable="true"]{outline:none;cursor:text;caret-color:#7b2cbf}
.cms-editing [data-cms-region] a,.cms-editing [data-cms-region] button{cursor:default}
.cms-show-mega .mega{opacity:1!important;visibility:visible!important;transform:none!important}
#cms-editor{font:13px/1.4 Inter,system-ui,-apple-system,sans-serif;color:#1d1a24}
#cms-editor .cms-box{position:fixed;pointer-events:none;z-index:2147483000;border-radius:3px;transition:all .06s}
#cms-editor .cms-hover{outline:1.5px dashed rgba(123,44,191,.7)}
#cms-editor .cms-sel{outline:2px solid #7b2cbf;box-shadow:0 0 0 4px rgba(123,44,191,.18)}
#cms-editor .cms-tag{position:absolute;left:-2px;top:-22px;background:#7b2cbf;color:#fff;font:600 11px/1 Inter,system-ui,sans-serif;padding:4px 6px;border-radius:4px 4px 0 0;white-space:nowrap}
#cms-editor .cms-bar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483100;display:flex;align-items:center;gap:6px;background:#16131d;color:#fff;border-radius:14px;padding:7px;box-shadow:0 18px 40px -10px rgba(0,0,0,.55);max-width:calc(100vw - 20px);overflow-x:auto}
#cms-editor .cms-bar .cms-title{padding:0 8px;font-weight:600;white-space:nowrap;max-width:220px;overflow:hidden;text-overflow:ellipsis}
#cms-editor .cms-bar .cms-title small{display:block;font-weight:500;color:#a79fb5;font-size:11px}
#cms-editor .cms-bar button,#cms-editor .cms-bar a{border:0;background:rgba(255,255,255,.08);color:#fff;border-radius:9px;padding:9px 12px;font:600 12.5px/1 Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap;text-decoration:none}
#cms-editor .cms-bar button:hover,#cms-editor .cms-bar a:hover{background:rgba(255,255,255,.16)}
#cms-editor .cms-bar button:disabled{opacity:.35;cursor:default}
#cms-editor .cms-bar .save{background:#7b2cbf}
#cms-editor .cms-bar .save.dirty{background:#16a34a}
#cms-editor .cms-bar .sep{width:1px;height:24px;background:rgba(255,255,255,.15);margin:0 2px}
#cms-editor .cms-panel{position:fixed;right:14px;top:84px;bottom:84px;width:310px;z-index:2147483100;background:#fff;border-radius:14px;box-shadow:0 20px 50px -12px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.05);display:flex;flex-direction:column;overflow:hidden}
#cms-editor .cms-panel-head{padding:12px 14px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
#cms-editor .cms-panel-body{padding:12px 14px 16px;overflow:auto;flex:1}
#cms-editor .cms-crumbs{display:flex;flex-wrap:wrap;gap:3px;margin-top:6px}
#cms-editor .cms-crumbs button{border:0;background:#f2eff6;border-radius:5px;padding:3px 6px;font:500 11px/1.2 ui-monospace,Menlo,monospace;cursor:pointer;color:#4b4357}
#cms-editor .cms-crumbs button.on{background:#7b2cbf;color:#fff}
#cms-editor .cms-region{display:inline-block;font-size:11px;font-weight:700;padding:3px 7px;border-radius:6px;background:#f2eff6;color:#5b2390}
#cms-editor .cms-region.shared{background:#fff4e0;color:#9a5b00}
#cms-editor .cms-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px}
#cms-editor .cms-actions .cmsx-btn{white-space:normal;text-align:center}
#cms-editor .cms-fmt{display:flex;gap:4px;flex-wrap:wrap}
#cms-editor .cms-fmt button{min-width:34px}
#cms-editor .cms-help{background:#f7f4fb;border-radius:10px;padding:10px 12px;color:#4b4357;font-size:12.5px;margin:0 0 4px}
#cms-editor .cms-img-prev{width:100%;max-height:140px;object-fit:contain;border-radius:8px;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/14px 14px;margin-bottom:8px}
#cms-editor .cms-check{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:13px}
#cms-editor details summary{cursor:pointer;font-weight:600;margin-top:16px;color:#4b4357}
#cms-editor .cms-sec-list{display:flex;flex-direction:column;gap:6px}
#cms-editor .cms-sec-item{display:flex;justify-content:space-between;gap:10px;align-items:center;border:1px solid #eee;border-radius:10px;padding:9px 11px}
#cms-editor .cms-sec-item b{display:block;font-size:13px}
#cms-editor .cms-sec-item small{color:#7a7385;font-size:11.5px}
@media (max-width:760px){
  #cms-editor .cms-panel{left:8px;right:8px;top:auto;bottom:74px;width:auto;max-height:46vh}
  #cms-editor .cms-bar .cms-title{display:none}
}
`;
