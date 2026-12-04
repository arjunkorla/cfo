/* ===== CFO navigation — shared by cfo-overview.html and cfo-workspace.html =====
   Contextual O2C navigation (left) + AI Native Suite (right), ported from the reference cfo-workspace-navigation.html
   (same labels, icons, states and interactions), plus top/bottom scroll indicators. Styles: components/cfo-nav.css.
   Needs, from the page: <aside class="sidebar cnav" id="sidebar">, #sbScrim + #menuBtn (page drawer), <main id="main">,
   <nav class="ais" id="aiSuite">, #aisScrim, #appProgress, #navStatus, and the page globals ICONS, ic() and toast().
   Load it after the page script (the workspace's window.CFO_WORKSPACE must exist).
   Labels and grouping: Emagia_Navigation_Menu.txt (source of truth); `short` = the stacked label where the full name
   does not fit (full name in the tooltip and the accessible name). Real destinations only: CFO Overview and CFO Workspace.
   The current page (header data-page) is the in-page home; every other page or tool opens a placeholder in the content
   area that says it is not built here — nothing is loaded, called or simulated. Current destination in the URL:
   ?nav=<module>/<page>, ?nav=<module> or ?nav=ai/<tool> (absent = the page itself). The left panel opens expanded on every
   load; the AI Native Suite opens collapsed and remembers its state for the browser session (sessionStorage
   erms.emagia.aisuite.collapsed).
   Left: module header (current module; opens the module switcher popover) → submenu (scrolls, scrollbar hidden) →
   collapse control + branding at the bottom. ≥ 1024px docked, 88px stacked items or a 64px icon rail; < 1024px a drawer
   (header menu button). Right: ≥ 1280px docked, expands/collapses from the title or the bottom control (collapsed by
   default); 768–1279px icon-only; < 768px a drawer from the header "AI Native Suite" button. */
(function(){
  'use strict';
  var NAV_ICONS={"info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","sliders-horizontal":"<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\"/><line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\"/><line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\"/><line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\"/><line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\"/><line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\"/><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"/><line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\"/>","mail":"<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/>","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","chart-line":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"m19 9-5 5-4-4-3 3\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","hand-coins":"<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\"/><path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/><path d=\"m2 16 6 6\"/><circle cx=\"16\" cy=\"9\" r=\"2.9\"/><circle cx=\"6\" cy=\"5\" r=\"3\"/>","receipt-text":"<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/><path d=\"M14 8H8\"/><path d=\"M16 12H8\"/><path d=\"M13 16H8\"/>","banknote":"<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>","message-square-warning":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/><path d=\"M12 7v2\"/><path d=\"M12 13h.01\"/>","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>","bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","chart-pie":"<path d=\"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z\"/><path d=\"M21.21 15.89A10 10 0 1 1 8 2.83\"/>","briefcase-business":"<path d=\"M12 12h.01\"/><path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"/><path d=\"M22 13a18.15 18.15 0 0 1-20 0\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","credit-card":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/>","files":"<path d=\"M20 7h-3a2 2 0 0 1-2-2V2\"/><path d=\"M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z\"/><path d=\"M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8\"/>","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>","scissors":"<circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M8.12 8.12 12 12\"/><path d=\"M20 4 8.12 15.88\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M14.8 14.8 20 20\"/>","shopping-cart":"<circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"19\" cy=\"21\" r=\"1\"/><path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/>","arrow-left-right":"<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>","building-2":"<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\"/><path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\"/><path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\"/><path d=\"M10 6h4\"/><path d=\"M10 10h4\"/><path d=\"M10 14h4\"/><path d=\"M10 18h4\"/>","network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","folder-open":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>","list-checks":"<path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/><path d=\"M13 6h8\"/><path d=\"M13 12h8\"/><path d=\"M13 18h8\"/>","list-todo":"<rect x=\"3\" y=\"5\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"M13 6h8\"/><path d=\"M13 12h8\"/><path d=\"M13 18h8\"/>","briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","package":"<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12\"/><path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\"/><path d=\"m7.5 4.27 9 5.15\"/>","file-text":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","clipboard-list":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4\"/><path d=\"M12 16h4\"/><path d=\"M8 11h.01\"/><path d=\"M8 16h.01\"/>","bell-ring":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/><path d=\"M4 2C2.8 3.7 2 5.7 2 8\"/><path d=\"M22 8c0-2.3-.8-4.3-2-6\"/>","scroll-text":"<path d=\"M15 12h-5\"/><path d=\"M15 8h-5\"/><path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/>","phone":"<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>","message-square":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>","building":"<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M9 22v-4h6v4\"/><path d=\"M8 6h.01\"/><path d=\"M16 6h.01\"/><path d=\"M12 6h.01\"/><path d=\"M12 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 10h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 10h.01\"/><path d=\"M8 14h.01\"/>","arrow-right-left":"<path d=\"m16 3 4 4-4 4\"/><path d=\"M20 7H4\"/><path d=\"m8 21-4-4 4-4\"/><path d=\"M4 17h16\"/>","contact":"<path d=\"M16 2v2\"/><path d=\"M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2\"/><path d=\"M8 2v2\"/><circle cx=\"12\" cy=\"11\" r=\"3\"/><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/>","bell":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>","receipt":"<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"/><path d=\"M12 17.5v-11\"/>","link-2":"<path d=\"M9 17H7A5 5 0 0 1 7 7h2\"/><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"/><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"/>","scale":"<path d=\"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"/><path d=\"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"/><path d=\"M7 21h10\"/><path d=\"M12 3v18\"/><path d=\"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2\"/>","upload":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\"/>","monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m9 12 2 2 4-4\"/>","scan-text":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 8h8\"/><path d=\"M7 12h10\"/><path d=\"M7 16h6\"/>","square-pen":"<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"/>","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","list":"<path d=\"M3 12h.01\"/><path d=\"M3 18h.01\"/><path d=\"M3 6h.01\"/><path d=\"M8 12h13\"/><path d=\"M8 18h13\"/><path d=\"M8 6h13\"/>","ticket":"<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M13 5v2\"/><path d=\"M13 17v2\"/><path d=\"M13 11v2\"/>","inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/>","truck":"<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"/><path d=\"M15 18H9\"/><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/>","terminal":"<polyline points=\"4 17 10 11 4 5\"/><line x1=\"12\" x2=\"20\" y1=\"19\" y2=\"19\"/>","mails":"<rect width=\"16\" height=\"13\" x=\"6\" y=\"4\" rx=\"2\"/><path d=\"m22 7-7.1 3.78c-.57.3-1.23.3-1.8 0L6 7\"/><path d=\"M2 8v11c0 1.1.9 2 2 2h14\"/>","mail-check":"<path d=\"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/><path d=\"m16 19 2 2 4-4\"/>","mail-open":"<path d=\"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z\"/><path d=\"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10\"/>","bot-message-square":"<path d=\"M12 6V2H8\"/><path d=\"m8 18-4 4V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2Z\"/><path d=\"M2 12h2\"/><path d=\"M9 11v2\"/><path d=\"M15 11v2\"/><path d=\"M20 12h2\"/>","message-circle":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>","workflow":"<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/>","chart-no-axes-combined":"<path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/>","hard-drive":"<line x1=\"22\" x2=\"2\" y1=\"12\" y2=\"12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><line x1=\"6\" x2=\"6.01\" y1=\"16\" y2=\"16\"/><line x1=\"10\" x2=\"10.01\" y1=\"16\" y2=\"16\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","chevrons-left":"<path d=\"m11 17-5-5 5-5\"/><path d=\"m18 17-5-5 5-5\"/>","chevrons-right":"<path d=\"m6 17 5-5-5-5\"/><path d=\"m13 17 5-5-5-5\"/>","chevrons-up-down":"<path d=\"m7 15 5 5 5-5\"/><path d=\"m7 9 5-5 5 5\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>"};
  Object.keys(NAV_ICONS).forEach(function(k){if(!ICONS[k])ICONS[k]=NAV_ICONS[k]});

  // Which CFO page this is (the header's data-page): that page is the in-page home; the other CFO page is a real link
  var hdr=document.querySelector('[data-emagia-header]');
  var PAGE=hdr&&hdr.getAttribute('data-page')==='overview'?'overview':'workspace';
  var CFO_FILES={overview:'cfo-overview.html',workspace:'cfo-workspace.html'};
  function cfoPage(id){return id===PAGE?{home:true}:{href:CFO_FILES[id]}}
  function pg(id,label,icon,extra){var p={id:id,label:label,icon:icon};for(var k in extra)p[k]=extra[k];return p}
  var GROUPS=[
    {id:'o2c',label:'Order to Cash',modules:[
      {id:'home',label:'Home',icon:'house'},
      {id:'credit',label:'Credit',icon:'credit-card',pages:[pg('dashboard','Dashboard','layout-dashboard'),pg('agent','Agent','bot'),pg('cases','Cases','folder-open'),pg('tasks','Tasks','list-checks'),pg('portfolio','Portfolio','briefcase'),pg('orders','Orders','package'),pg('documents','Documents','file-text'),pg('customer-form','Customer Form','clipboard-list')]},
      {id:'collections',label:'Collections',short:'Collect.',icon:'files',pages:[pg('dashboard','Dashboard','layout-dashboard'),pg('agent','Agent','bot'),pg('all-tasks','All Tasks','list-todo'),pg('tasks','Tasks','list-checks'),pg('forecast','Forecast','chart-line'),pg('dunning','Dunning','bell-ring'),pg('letters','Letters','scroll-text'),pg('calls','Calls','phone'),pg('messages','Messages','message-square'),pg('sf-cases','SF Cases','cloud'),pg('cases','Cases','folder-open')]},
      {id:'receivables',label:'Receivables',short:'Receiv.',icon:'receipt-text',pages:[pg('company','Company','building'),pg('transactions','Transactions','arrow-right-left'),pg('customers-360','Customers 360','contact'),pg('reminders','Reminders','bell')]},
      {id:'cash-app',label:'Cash App',icon:'wallet',pages:[pg('dashboard','Dashboard','layout-dashboard'),pg('agent','Agent','bot'),pg('receipts','Receipts','receipt'),pg('matched','Matched','link-2'),pg('remits','Remits','hand-coins'),pg('crdb','CRDB','scale'),pg('upload','Upload','upload'),pg('rules','Rules','sliders-horizontal')]},
      {id:'deductions',label:'Deductions',short:'Deduct.',icon:'scissors',pages:[pg('dashboard','Dashboard','layout-dashboard'),pg('command-center','Command Center','monitor'),pg('workbench','Workbench','wrench'),pg('approvals','Approvals','badge-check'),pg('extract','Extract','scan-text'),pg('manual','Manual','square-pen'),pg('profile','Profile','user-round'),pg('ai-governance','AI Governance','shield-check'),pg('audit-logs','Audit logs','history')]},
      {id:'disputes',label:'Disputes',icon:'message-square-warning',pages:[pg('disputes','Disputes','message-square-warning'),pg('items','Items','list'),pg('tickets','Tickets','ticket')]},
      {id:'order-entry',label:'Order Entry',short:'Orders',icon:'shopping-cart',pages:[pg('order-intake','Order Intake','inbox'),pg('orders','Orders','package'),pg('tracking','Tracking','truck'),pg('command-center','Command Center','monitor'),pg('erp-console','ERP Console','terminal')]}
    ]},
    {id:'insights',label:'Insights',modules:[
      {id:'reports',label:'Reports',icon:'chart-column',pages:[pg('reports','Reports','chart-column')]},
      {id:'gia-inbox',label:'Gia Inbox',icon:'mail',pages:[pg('collection-emails','Collection Emails','mails'),pg('credit-emails','Credit Emails','mail-check'),pg('remittance-emails','Remittance Emails','mail-open')]},
      // CFO: the existing entry points only (same names as the header search pages) — no invented sub-pages
      {id:'cfo',label:'CFO',icon:'briefcase-business',pages:[pg('overview','CFO Overview','layout-dashboard',cfoPage('overview')),pg('workspace','CFO Workspace','sparkles',cfoPage('workspace'))]}
    ]},
    {id:'platform',label:'Platform',modules:[
      {id:'emagia-exchange',label:'Emagia Exchange',short:'Exchange',icon:'arrow-left-right'},
      {id:'ap-portals',label:'AP Portals',icon:'building-2'},
      {id:'gcc',label:'GCC',icon:'network'}
    ]}
  ];
  // Gia Agent is the current application for the CFO pages (approved launcher baseline, 2026-11-16)
  var AI=[['gia-agent','Gia Agent','sparkles'],['gia','Gia','bot'],['gia-gpt','Gia GPT','bot-message-square'],['ai-assistant','AI Assistant','message-circle'],
    ['gia-agent-studio','Gia Agent Studio','workflow'],['gia-alpha-cash','Gia Alpha Cash','wallet'],['gia-voice','Gia Voice','phone'],
    ['gia-analytics','Gia Analytics','chart-no-axes-combined'],['account-payable','Account payable','banknote'],['gia-docs','Gia Docs','file-text'],
    ['gia-drive','Gia Drive','hard-drive'],['graphs','Graphs','chart-pie'],['collaboration','Collaboration','users','Collab.']].map(function(a){return {id:a[0],label:a[1],icon:a[2],short:a[3]}});
  var AI_CURRENT='gia-agent',HOME='cfo/'+PAGE;

  var MOD={},DEST={};
  GROUPS.forEach(function(g){g.modules.forEach(function(m){
    m.group=g;MOD[m.id]=m;
    if(m.pages)m.pages.forEach(function(p){DEST[m.id+'/'+p.id]={key:m.id+'/'+p.id,module:m,page:p}});
    else DEST[m.id]={key:m.id,module:m};
  })});
  AI.forEach(function(a){DEST['ai/'+a.id]={key:'ai/'+a.id,ai:a}});

  var $=function(id){return document.getElementById(id)},b=document.body,sb=$('sidebar'),ais=$('aiSuite');
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var mqWide=matchMedia('(min-width:1280px)'),mqDesk=matchMedia('(min-width:1024px)'),mqTab=matchMedia('(min-width:768px)');
  var SS_AI='erms.emagia.aisuite.collapsed';
  function ssGet(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
  function ssSet(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}
  var HOME_LABEL=DEST[HOME].page.label,homeTitle=document.title;
  var cur=HOME,view='cfo',collapsed=false,aisCollapsed=ssGet(SS_AI)!=='0'; // left expanded; AI suite collapsed unless expanded earlier this session

  /* ---------- Loading feedback: only while something is really loading ---------- */
  var prog=$('appProgress'),status=$('navStatus');
  function announce(msg){status.textContent='';setTimeout(function(){status.textContent=msg},30)}
  function progress(msg){prog.setAttribute('aria-label',msg);prog.hidden=false;announce(msg)}
  function done(){prog.hidden=true}
  if(document.readyState==='complete')done();else window.addEventListener('load',done);
  window.addEventListener('pageshow',function(e){if(e.persisted)done()}); // back/forward cache after following a link

  /* ---------- Placeholder destination (pages and tools not built in this prototype): an honest notice, never fake data ---------- */
  var dm=document.createElement('main');dm.id='destMain';dm.setAttribute('aria-labelledby','destTitle');dm.hidden=true;
  dm.innerHTML='<section class="card dest-card"><div class="dest-state"><span class="icon-badge" id="destIcon"></span>'+
    '<p class="t-micro dest-path" id="destPath"></p><h1 class="dest-title" id="destTitle" tabindex="-1"></h1><p id="destText"></p>'+
    '<p class="dest-note">'+ic('info',14)+'Placeholder · not connected in this prototype</p>'+
    '<div class="dest-actions"><button class="btn btn-primary" type="button" id="destWs">Open '+esc(HOME_LABEL)+'</button>'+
    '<button class="btn btn-secondary" type="button" id="destModules">Browse modules</button></div></div></section>';
  $('main').parentNode.insertBefore(dm,$('main').nextSibling);

  /* ---------- Left panel ---------- */
  sb.innerHTML='<div class="cnav-ctx" id="cnavCtx" hidden></div><nav class="cnav-scroll" id="cnavNav"></nav>'+
    '<div class="cnav-bottom"><button type="button" class="cnav-toggle" id="cnavToggle" aria-controls="sidebar"></button>'+
    '<div class="cnav-foot"><img src="components/assets/powered-by-emagia.png" alt="Powered by Emagia" width="60"></div></div>';
  var nav=$('cnavNav'),ctx=$('cnavCtx');

  function dest(){return DEST[cur]}
  function curModule(){var d=dest();return d&&d.module?d.module.id:null}
  // Visible label = short form where given; the full name stays the accessible name and the tooltip (data-tip)
  function labelHtml(full,short){
    return short&&short!==full?'<span class="cnav-label" aria-hidden="true" data-short>'+esc(short)+'</span><span class="sr-only">'+esc(full)+'</span>':'<span class="cnav-label">'+esc(full)+'</span>';
  }
  function itemHtml(tag,attrs,icon,full,short,after){
    return '<li><'+tag+' class="cnav-item" data-tip="'+esc(full)+'"'+attrs+'>'+ic(icon,20)+labelHtml(full,short)+(after||'')+'</'+tag+'></li>';
  }
  function renderNav(){
    if(view==='modules'){
      ctx.hidden=true;ctx.innerHTML='';
      nav.setAttribute('aria-label','O2C modules');
      nav.innerHTML=GROUPS.map(function(g){
        return '<span class="cnav-group" id="cnavG-'+g.id+'">'+esc(g.label)+'</span><ul class="cnav-list" aria-labelledby="cnavG-'+g.id+'">'+
          g.modules.map(function(m){
            var on=curModule()===m.id,n=m.pages?m.pages.length:0;
            return itemHtml('button',' type="button" data-module="'+m.id+'"'+(on?(n?' aria-current="true"':' aria-current="page"'):''),m.icon,m.label,m.short,
              n?'<span class="sr-only">, '+n+(n===1?' page':' pages')+'</span>':'');
          }).join('')+'</ul>';
      }).join('');
    }else{
      var m=MOD[view];
      ctx.hidden=false;
      ctx.innerHTML='<button type="button" class="cnav-modbtn" id="cnavModBtn" aria-haspopup="menu" aria-expanded="false" aria-controls="cnavPop"'+
        ' aria-label="Current module: '+esc(m.label)+'. Switch module" data-tip="'+esc(m.label)+' · Switch module">'+
        '<span class="cnav-mod-ic">'+ic(m.icon,20)+'</span><span class="cnav-mod-name" aria-hidden="true"><span>'+esc(m.short||m.label)+'</span>'+ic('chevrons-up-down',12)+'</span></button>';
      nav.setAttribute('aria-label',m.label+' pages');
      nav.innerHTML='<ul class="cnav-list">'+m.pages.map(function(p){
        var k=m.id+'/'+p.id,cu=cur===k?' aria-current="page"':'';
        return p.href?itemHtml('a',' href="'+esc(p.href)+'" data-dest="'+k+'"'+cu,p.icon,p.label):itemHtml('button',' type="button" data-dest="'+k+'"'+cu,p.icon,p.label);
      }).join('')+'</ul>';
    }
    var a=nav.querySelector('[aria-current]');if(a&&a.scrollIntoView)a.scrollIntoView({block:'nearest'}); // keep the active item in view
    watchEdges();
  }

  /* ---------- Module switcher popover (from the current-module header) ---------- */
  var pop=document.createElement('div');
  pop.className='cnav-pop';pop.id='cnavPop';pop.hidden=true;
  pop.innerHTML='<div role="menu" aria-label="Switch module">'+GROUPS.map(function(g){
    return '<div role="group" aria-labelledby="cnavPG-'+g.id+'"><span class="cnav-pop-group" id="cnavPG-'+g.id+'">'+esc(g.label)+'</span><div class="cnav-pop-grid">'+
      g.modules.map(function(m){
        return '<button type="button" class="cnav-pop-item" role="menuitemradio" aria-checked="false" tabindex="-1" data-pmod="'+m.id+'" aria-label="'+esc(m.label)+'"'+(m.short?' title="'+esc(m.label)+'"':'')+'>'+
          ic(m.icon,20)+'<span aria-hidden="true">'+esc(m.short||m.label)+'</span><span class="cnav-pop-check">'+ic('check',12)+'</span></button>';
      }).join('')+'</div></div>';
  }).join('')+'</div>';
  document.body.appendChild(pop);
  var popItems=[].slice.call(pop.querySelectorAll('.cnav-pop-item'));
  function popOpen(){return !pop.hidden}
  function openPop(){
    var btn=$('cnavModBtn');if(!btn)return;hideTip();
    popItems.forEach(function(x){x.setAttribute('aria-checked',String(x.dataset.pmod===view))});
    pop.hidden=false;btn.setAttribute('aria-expanded','true');
    // beside the navigation, aligned with the module header, kept inside the viewport
    var r=btn.getBoundingClientRect(),s=sb.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=window.innerHeight,w=pop.offsetWidth,h=pop.offsetHeight;
    pop.style.left=Math.max(8,Math.min(s.right+8,vw-w-8))+'px';pop.style.top=Math.max(8,Math.min(r.top,vh-h-8))+'px';
    var c=pop.querySelector('[aria-checked="true"]')||popItems[0];c.tabIndex=0;c.focus();
  }
  function closePop(focusBtn){
    if(!popOpen())return;
    pop.hidden=true;popItems.forEach(function(x){x.tabIndex=-1});
    var btn=$('cnavModBtn');if(btn){btn.setAttribute('aria-expanded','false');if(focusBtn)btn.focus()}
  }
  pop.addEventListener('click',function(e){
    var t=e.target.closest('[data-pmod]');if(!t)return;
    closePop(false);selectModule(t.dataset.pmod,true);
  });
  pop.addEventListener('keydown',function(e){
    var i=popItems.indexOf(document.activeElement),n=-1;
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closePop(true);return}
    if(e.key==='Tab'){closePop(false);return}
    if(i<0)return;
    if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%popItems.length;
    else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=i<=0?popItems.length-1:i-1;
    else if(e.key==='Home')n=0;else if(e.key==='End')n=popItems.length-1;
    if(n>=0){e.preventDefault();popItems[i].tabIndex=-1;popItems[n].tabIndex=0;popItems[n].focus()}
  });
  document.addEventListener('pointerdown',function(e){if(popOpen()&&!pop.contains(e.target)&&!e.target.closest('#cnavModBtn'))closePop(false)});
  var lastW=window.innerWidth; // the header it is anchored to never scrolls; only a width change can misplace it
  window.addEventListener('resize',function(){if(window.innerWidth!==lastW){lastW=window.innerWidth;closePop(false)}});

  /* ---------- Right panel: AI Native Suite ---------- */
  ais.innerHTML='<div class="ais-head"><h2 class="ais-title" id="aisTitle"><button type="button" class="ais-title-btn" id="aisTitleBtn" aria-controls="aiSuite">AI Native Suite</button></h2></div>'+
    '<div class="ais-scroll"><ul class="ais-list">'+AI.map(function(a){
      return '<li><button type="button" class="ais-item" data-ai="'+a.id+'" data-tip="'+esc(a.label)+'">'+ic(a.icon,20)+
        (a.short?'<span class="ais-label" aria-hidden="true" data-short>'+esc(a.short)+'</span><span class="sr-only">'+esc(a.label)+'</span>':'<span class="ais-label">'+esc(a.label)+'</span>')+'</button></li>';
    }).join('')+'</ul></div>'+
    '<div class="ais-bottom"><button type="button" class="icon-btn ais-toggle" id="aisToggle" aria-controls="aiSuite"></button></div>';
  function renderAi(){
    var d=dest(),on=d&&d.ai?d.ai.id:AI_CURRENT;
    [].forEach.call(ais.querySelectorAll('.ais-item'),function(x){if(x.dataset.ai===on)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});
  }
  // < 768px: header button opens the suite as a drawer
  var aisBtn=document.createElement('button');
  aisBtn.type='button';aisBtn.className='icon-btn';aisBtn.id='aisBtn';aisBtn.title='AI Native Suite';
  aisBtn.setAttribute('aria-label','Open AI Native Suite');aisBtn.setAttribute('aria-controls','aiSuite');aisBtn.setAttribute('aria-expanded','false');
  aisBtn.innerHTML=ic('sparkles',18);
  var tbRight=document.querySelector('[data-emagia-header] .tb-right');
  if(tbRight)tbRight.insertBefore(aisBtn,tbRight.querySelector('.tb-div'));

  /* ---------- Scroll indicators: fade the top/bottom edge while more items are hidden that way ---------- */
  var aisScroll=ais.querySelector('.ais-scroll');
  function edges(el){
    var up=el.scrollTop>1,down=el.scrollTop+el.clientHeight<el.scrollHeight-1;
    el.classList.toggle('nav-more-up',up);el.classList.toggle('nav-more-down',down);
  }
  // size changes (window, collapse/expand, label wrapping) re-check both lists; the left list is re-observed after each render
  var edgeRO=window.ResizeObserver?new ResizeObserver(function(){edges(nav);edges(aisScroll)}):null;
  function watchEdges(){
    edges(nav);edges(aisScroll);if(!edgeRO)return;
    edgeRO.disconnect();
    [nav,aisScroll].forEach(function(el){edgeRO.observe(el);[].forEach.call(el.children,function(c){edgeRO.observe(c)})});
  }
  [nav,aisScroll].forEach(function(el){el.addEventListener('scroll',function(){edges(el)},{passive:true})});
  if(!edgeRO)window.addEventListener('resize',function(){edges(nav);edges(aisScroll)});

  /* ---------- Layout states ---------- */
  function setToggle(btn,label,icon,expanded,size){btn.setAttribute('aria-label',label);btn.setAttribute('data-tip',label);btn.removeAttribute('title');btn.setAttribute('aria-expanded',String(expanded));btn.innerHTML=ic(icon,size||20)}
  function syncToggles(){
    var lt=$('cnavToggle'),rt=$('aisToggle');
    if(!mqDesk.matches)setToggle(lt,'Close navigation','x',b.classList.contains('nav-open'));
    else setToggle(lt,collapsed?'Expand navigation':'Collapse navigation',collapsed?'chevrons-right':'chevrons-left',!collapsed);
    if(!mqTab.matches)setToggle(rt,'Close AI Native Suite','x',b.classList.contains('ais-open'),16);
    else setToggle(rt,aisCollapsed?'Expand AI Native Suite':'Collapse AI Native Suite',aisCollapsed?'chevrons-left':'chevrons-right',!aisCollapsed,18);
    aisBtn.setAttribute('aria-expanded',String(b.classList.contains('ais-open')));
    var tb=$('aisTitleBtn'),can=mqWide.matches; // the title toggles only where the bottom expand/collapse control is available
    tb.disabled=!can;
    if(can){tb.setAttribute('aria-expanded',String(!aisCollapsed));tb.setAttribute('data-tip',rt.getAttribute('aria-label'))}
    else{tb.removeAttribute('aria-expanded');tb.removeAttribute('data-tip')}
  }
  function layout(){
    var wide=mqWide.matches,desk=mqDesk.matches,tab=mqTab.matches;
    b.classList.toggle('cnav-rail',desk&&collapsed);
    b.classList.toggle('ais-rail',tab&&(wide?aisCollapsed:true));
    b.classList.toggle('ais-locked',tab&&!wide);
    if(tab&&b.classList.contains('ais-open'))setAisOpen(false,false);
    hideTip();closePop(false);syncToggles();
  }
  [mqWide,mqDesk,mqTab].forEach(function(q){if(q.addEventListener)q.addEventListener('change',layout);else q.addListener(layout)});
  function closeDrawer(){var mb=$('menuBtn');if(b.classList.contains('nav-open')&&mb)mb.click()} // page's own drawer logic
  function setAisOpen(open,focusBtn){
    b.classList.toggle('ais-open',open);$('aisScrim').hidden=!open;syncToggles();
    if(open){closeDrawer();var c=ais.querySelector('[aria-current]')||ais.querySelector('.ais-item');if(c)c.focus()}
    else if(focusBtn)aisBtn.focus();
  }
  $('cnavToggle').addEventListener('click',function(){
    if(!mqDesk.matches){var mb=$('menuBtn');closeDrawer();if(mb)mb.focus();return}
    collapsed=!collapsed;layout();showTip($('cnavToggle'));
  });
  function toggleAis(src){aisCollapsed=!aisCollapsed;ssSet(SS_AI,aisCollapsed?'1':'0');layout();showTip(src)}
  $('aisToggle').addEventListener('click',function(){
    if(!mqTab.matches){setAisOpen(false,true);return}
    toggleAis(this);
  });
  $('aisTitleBtn').addEventListener('click',function(){if(mqWide.matches)toggleAis(this)});
  aisBtn.addEventListener('click',function(){setAisOpen(!b.classList.contains('ais-open'),false)});
  $('aisScrim').addEventListener('click',function(){setAisOpen(false,true)});
  if(window.MutationObserver)new MutationObserver(function(){
    if(b.classList.contains('nav-open')&&b.classList.contains('ais-open'))setAisOpen(false,false);
    if(!b.classList.contains('nav-open')&&!mqDesk.matches)closePop(false);
    syncToggles();
  }).observe(b,{attributes:true,attributeFilter:['class']});

  /* ---------- Tooltips: icon rails, shortened labels, the module header and the collapse control ---------- */
  var tip=document.createElement('div');tip.className='nav-tip';tip.id='navTip';tip.setAttribute('aria-hidden','true');tip.hidden=true;
  document.body.appendChild(tip);
  function showTip(el){
    if(popOpen())return;
    // shown for icon rails, shortened or clipped labels, and the module header / collapse control (they explain an action)
    var left=sb.contains(el),text=el.getAttribute('data-tip');if(!text)return;
    var l=el.querySelector('.cnav-label,.ais-label'),cut=l&&(l.hasAttribute('data-short')||l.scrollHeight>l.clientHeight+1);
    if(!(b.classList.contains(left?'cnav-rail':'ais-rail')||cut||el.matches('.cnav-modbtn,.cnav-toggle,.ais-toggle,.ais-title-btn')))return;
    var r=el.getBoundingClientRect();tip.textContent=text;tip.hidden=false;tip.style.top=(r.top+r.height/2)+'px';
    if(left){tip.style.left=(r.right+8)+'px';tip.style.right='auto'}else{tip.style.right=(document.documentElement.clientWidth-r.left+8)+'px';tip.style.left='auto'}
  }
  function hideTip(){tip.hidden=true}
  var TIP='.cnav-item,.cnav-modbtn,.cnav-toggle,.ais-item,.ais-toggle,.ais-title-btn';
  [sb,ais].forEach(function(root){
    root.addEventListener('mouseover',function(e){var t=e.target.closest(TIP);if(t)showTip(t);else hideTip()});
    root.addEventListener('mouseleave',hideTip);
    root.addEventListener('focusin',function(e){var t=e.target.closest(TIP);if(t)showTip(t);else hideTip()});
    root.addEventListener('focusout',hideTip);
    root.addEventListener('scroll',hideTip,true);
  });

  /* ---------- Keyboard: ↑/↓/Home/End between items; Esc = tooltip → drawer ---------- */
  function arrows(e,items){
    var i=items.indexOf(document.activeElement);if(i<0)return;
    var n=e.key==='ArrowDown'?Math.min(i+1,items.length-1):e.key==='ArrowUp'?Math.max(i-1,0):e.key==='Home'?0:e.key==='End'?items.length-1:-1;
    if(n>=0){e.preventDefault();items[n].focus()}
  }
  sb.addEventListener('keydown',function(e){
    if(e.key==='Escape'){if(!tip.hidden){e.stopPropagation();hideTip()}return} // < 1024px the page's drawer handler closes it
    if(e.target.id==='cnavModBtn'&&e.key==='ArrowDown'&&e.altKey){e.preventDefault();openPop();return}
    arrows(e,[].slice.call(sb.querySelectorAll('.cnav-modbtn,.cnav-item')));
  });
  ais.addEventListener('keydown',function(e){
    if(e.key==='Escape'){
      if(!tip.hidden){e.stopPropagation();hideTip();return}
      if(b.classList.contains('ais-open')){e.stopPropagation();setAisOpen(false,true)}
      return;
    }
    arrows(e,[].slice.call(ais.querySelectorAll('.ais-item')));
  });

  /* ---------- Destinations ---------- */
  var crumbExtra=[];
  function crumbs(){
    var ol=document.querySelector('.crumb ol');if(!ol)return;
    crumbExtra.forEach(function(li){li.remove()});crumbExtra=[];
    // parts: {label, icon, link?} — every crumb carries the icon of its destination; the module crumb links to the
    // module's first page (in-page); AI Native Suite has no page of its own, so it stays text
    var base=[].slice.call(ol.children),d=dest(),parts=[];
    if(d&&d.ai)parts=[{label:'AI Native Suite',icon:'layout-grid'},{label:d.ai.label,icon:d.ai.icon}];
    else if(d&&cur!==HOME){var m=d.module;
      parts=d.page?[{label:m.label,icon:m.icon,link:m.id+'/'+m.pages[0].id},{label:d.page.label,icon:d.page.icon}]:[{label:m.label,icon:m.icon}]}
    var home=d&&d.module&&d.module.id==='home';
    base.forEach(function(li,i){li.hidden=cur!==HOME&&(i>0||home)});
    var sep=base[1]&&base[1].firstElementChild;
    parts.forEach(function(p,i){
      var li=document.createElement('li'),last=i===parts.length-1,s;
      if(sep&&!(home&&i===0))li.appendChild(sep.cloneNode(true));
      if(last){s=document.createElement('span');s.setAttribute('aria-current','page');s.innerHTML=ic(p.icon,14)+'<span class="eh-trunc" title="'+esc(p.label)+'">'+esc(p.label)+'</span>'}
      else if(p.link){s=document.createElement('a');s.href='?nav='+encodeURIComponent(p.link);s.setAttribute('data-nav-link',p.link);s.innerHTML=ic(p.icon,14)+esc(p.label)}
      else{s=document.createElement('span');s.className='eh-crumb-text';s.innerHTML=ic(p.icon,14)+esc(p.label)}
      li.appendChild(s);li.setAttribute('data-nav-crumb','');ol.appendChild(li);crumbExtra.push(li);
    });
  }
  // Workspace category crumb (#crumbCat, set by the workspace): show the selected category tab's own icon
  function crumbCatIcon(){
    var c=$('crumbCat'),t=document.querySelector('#catTabs [aria-selected="true"] .ic');if(!c||!t)return;
    var old=c.parentNode.querySelector('.ic');if(old)old.remove();
    c.parentNode.insertBefore(t.cloneNode(true),c);
  }
  if($('crumbCat')&&window.MutationObserver)new MutationObserver(crumbCatIcon).observe($('crumbCat'),{childList:true,characterData:true,subtree:true});
  crumbCatIcon();
  document.addEventListener('click',function(e){
    var a=e.target.closest('.crumb a[data-nav-link]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
    e.preventDefault();open(a.getAttribute('data-nav-link'),{push:true,focus:true});
  });
  function fillPlaceholder(d){
    var label,path,icon,text;
    if(d.ai){label=d.ai.label;path='AI Native Suite';icon=d.ai.icon;
      text=label+' isn’t connected in this prototype. No AI model or service is called, and no results, records or conversations are shown or simulated.'}
    else if(d.page){label=d.page.label;path=d.module.group.label+' · '+d.module.label;icon=d.page.icon;
      text=d.module.label+' › '+d.page.label+' isn’t available in this prototype. Only the CFO pages are built here and no data source is connected for this page, so nothing is loaded or simulated.'}
    else{label=d.module.label;path=d.module.group.label;icon=d.module.icon;
      text=(d.module.id==='home'?'The application home page isn’t linked in this prototype.':label+' isn’t available in this prototype.')+' No data source is connected for it, so nothing is loaded or simulated.'}
    $('destIcon').innerHTML=ic(icon,20);$('destPath').textContent=path;$('destTitle').textContent=label;$('destText').textContent=text;
    $('destModules').hidden=!!d.ai;
    document.title=label+' · '+(d.ai?'AI Native Suite':d.module.label)+' · ERMS Admin';
    return label;
  }
  function urlKey(){var n=new URLSearchParams(location.search).get('nav');var d=n&&DEST[n];return d&&!(d.page&&(d.page.href||d.page.home))?n:HOME}
  function homeFocusTarget(){return document.querySelector('#catTabs [aria-selected="true"]')||$('ws')||$('main')}

  // open(key, {push, from:'nav'|'module'|'ai', focus, silent})
  function open(k,o){
    o=o||{};var d=DEST[k];if(!d||(d.page&&d.page.href))k=HOME;d=DEST[k];
    cur=k;var msg;closePop(false);
    if(k===HOME){
      $('destMain').hidden=true;$('main').hidden=false;view='cfo';
      document.title=homeTitle;msg=HOME_LABEL;
    }else{
      if(!$('main').hidden)homeTitle=document.title; // the page may have changed its own title (workspace category)
      $('main').hidden=true;$('destMain').hidden=false;
      if(d.module)view=d.module.pages?d.module.id:'modules';
      msg=fillPlaceholder(d)+' — not available in this prototype';
    }
    renderNav();renderAi();crumbs();
    if(o.push){var u=new URL(location.href);if(k===HOME)u.searchParams.delete('nav');else u.searchParams.set('nav',k);if(u.href!==location.href)history.pushState({nav:k},'',u)}
    if(!o.silent)announce(msg);
    var target=k===HOME?homeFocusTarget():$('destTitle');
    // phones/tablets: choosing a page closes its drawer and moves focus to the content
    if(o.from==='nav'&&b.classList.contains('nav-open')){closeDrawer();target.focus();return}
    if(o.from==='ai'&&b.classList.contains('ais-open')){setAisOpen(false,false);target.focus();return}
    if(o.focus)target.focus();
  }
  function refocus(sel){var el=document.querySelector(sel);if(el)el.focus();return !!el}
  // Selecting a module opens its first page (CFO: the workspace); modules without pages open their placeholder
  function selectModule(id,fromPop){
    var m=MOD[id];
    if(!m.pages){open(m.id,{push:true,from:'module'});if(fromPop||mqDesk.matches)refocus('#cnavNav [data-module="'+m.id+'"]');return}
    var k=curModule()===m.id?cur:(m.id==='cfo'?HOME:m.id+'/'+m.pages[0].id);
    view=m.id;open(k,{push:true,from:'module',silent:true});
    announce(m.label+' · '+m.pages.length+(m.pages.length===1?' page':' pages'));
    if(!refocus('#cnavNav [aria-current]'))refocus('#cnavModBtn');
  }

  sb.addEventListener('click',function(e){
    var t=e.target.closest('#cnavModBtn,[data-module],[data-dest]');if(!t)return;
    if(t.id==='cnavModBtn'){if(popOpen())closePop(true);else openPop();return}
    var inNav=sb.contains(document.activeElement)||e.detail===0;
    if(t.dataset.module){selectModule(t.dataset.module,false);return}
    var key=t.dataset.dest,d=DEST[key];
    if(d.page.href){ // real page: let the browser follow the link; show progress unless it opens elsewhere
      if(!(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button))progress('Loading '+d.page.label);
      return;
    }
    e.preventDefault();open(key,{push:true,from:'nav'});
    if(inNav&&mqDesk.matches)refocus('#cnavNav [data-dest="'+key+'"]');
  });
  ais.addEventListener('click',function(e){
    var t=e.target.closest('[data-ai]');if(!t)return;
    var id=t.dataset.ai,inAis=ais.contains(document.activeElement)||e.detail===0;
    if(id===AI_CURRENT){
      if(cur===HOME){toast('Gia Agent is the current application.');return}
      open(HOME,{push:true,from:'ai'});
    }else open('ai/'+id,{push:true,from:'ai'});
    if(inAis&&mqTab.matches)refocus('#aiSuite [data-ai="'+id+'"]');
  });
  $('destWs').addEventListener('click',function(){open(HOME,{push:true,focus:true})});
  // "Browse modules": the module switcher when a module is open, else the module list
  $('destModules').addEventListener('click',function(){
    var opened=false;
    if(!mqDesk.matches&&!b.classList.contains('nav-open')){var mb=$('menuBtn');if(mb){mb.click();opened=true}}
    setTimeout(function(){
      if($('cnavModBtn'))openPop();
      else if(!refocus('#cnavNav [aria-current]'))refocus('#cnavNav .cnav-item');
    },opened?200:0); // wait for the drawer to slide in so the popover sits beside it
  });
  window.addEventListener('popstate',function(){setTimeout(function(){open(urlKey(),{})},0)}); // after the workspace's own handler

  // Header Global Search opens categories/agents in place: return to the workspace first
  if(window.CFO_WORKSPACE){var wsOpen=window.CFO_WORKSPACE.open;window.CFO_WORKSPACE.open=function(c,a){if(cur!==HOME)open(HOME,{push:true});return wsOpen(c,a)}}
  window.CFO_NAV={open:function(k){open(k,{push:true})},current:function(){return cur},view:function(){return view},showModules:function(){view='modules';renderNav()}};

  /* ---------- Init ---------- */
  layout();open(urlKey(),{silent:true});
})();
