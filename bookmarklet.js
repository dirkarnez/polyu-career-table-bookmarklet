(() => {
  
  // remove expired items
  
  // const a = globalObj[0].content.map(r => ({...r, "Closing / Initial Screening Date": new Date(r["Closing / Initial Screening Date"])}));

  // JSON.stringify(a.filter(r => r["Closing / Initial Screening Date"] > new Date()))
  
  $(".ITS_clickableTableRow").off("click");
  
  // 2. Intercept the click BEFORE any row/jQuery handler can run (note the `true` at the end)
  document.addEventListener('click', (event) => {
    // Look for data-href on either the <td> OR the parent <tr>
    const targetWithHref = event.target.closest('td[data-href], tr[data-href]');
    
    if (targetWithHref) {
      // Stop the original .ITS_clickableTableRow handler from firing!
      event.stopImmediatePropagation();
      event.preventDefault();
  
      const url = targetWithHref.dataset.href;
      if (url) {
        window.open(url, '_blank');
      }
    }
  }, true); // <-- 'true' makes your listener run FIRST, before jQuery's row click

})();
