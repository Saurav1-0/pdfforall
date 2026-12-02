/* PDFforAll – shared output-file naming.
   Every tool names its result:  <original file name>_<tool name>.<ext>
   e.g. "Report.pdf" + Merge  ->  "Report_merge.pdf"                      */
(function () {
  function baseName(name) {
    var n = String(name || '').split(/[\\/]/).pop();      // drop any path
    n = n.replace(/\.[^.]+$/, '');                         // drop last extension
    n = n.replace(/[\\/:*?"<>|\u0000-\u001F]/g, '_').trim();
    n = n.replace(/^\.+/, '');
    return n || 'document';
  }
  // pfaOutName('Report.pdf', 'merge', 'pdf')           -> 'Report_merge.pdf'
  // pfaOutName('Report.pdf', 'pdf-to-images', 'png', 'page-2') -> 'Report_pdf-to-images_page-2.png'
  window.pfaOutName = function (originalName, tool, ext, suffix) {
    return baseName(originalName) + '_' + tool + (suffix ? '_' + suffix : '') + '.' + ext;
  };
  // Sets the download attribute AND the visible button label to the same name.
  window.pfaSetDownload = function (btn, filename) {
    btn.download = filename;
    btn.textContent = '\u2B07\uFE0F Download ' + filename;
  };
})();
