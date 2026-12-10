(()=> {
  const groups = [
    {name:'Normativa', docs:[
      'IECM-ACU-CG-076-2026.pdf',
      'IECM-ACU-CG-073-2026.pdf',
      'IECM-ACU-CG-073-2026_Convocatoria.pdf',
      'IECM-ACU-CG-065-2026.pdf',
      'IECM-ACU-CG-065-2026_ANEXO.pdf',
      'Lineamientos.pdf',
      '06_Convocatoria INE.pdf',
      '06_Convocatoria_OPL.pdf',
      'Acuerdo INE 548.pdf',
      'INE Plan Integral PEC 26-27..pdf',
      'INE Calendarios de Coordinación 2026-2027.xlsx',
      'INE_Plan Integral y Calendario del Proceso Electoral Federal 2026-2027.pdf',
      'Reglamento Consejos Distritales (GOCDMX-13-11-2023).pdf',
      'Reglamento de Fiscalización.pdf',
      'Reglamento para el Registro de Partidos Políticos Locales.pdf',
      'Reglamento de Elecciones.pdf',
      'Convocatoria para participar en el Proceso Electoral 2026 - 2027.pdf',
      'Ley General del Partidos Políticos.pdf',
      'Constitución Política de los Estados Unidos Mexicanos.pdf',
      'Constitución Política de la Ciudad de México.pdf',
      'Código de Instituciones y Procedimiento Electorales de la CDMX.pdf'
    ]},
    {name:'Organización Electoral', docs:[
      'IECM-ACU-CG-093-2026.pdf',
      'IECM-ACU-CG-092-2026.pdf',
      'IECM-ACU-CG-091-2026.pdf',
      'IECM-ACU-CG-079-2026.pdf',
      'IECM-ACU-CG-078-2026.pdf',
      'IECM-ACU-CG-077-2026.pdf',
      'IECM-ACU-CG-075-2026.pdf',
      'INE-CG469-2026 Anexo.pdf',
      'INE-CG469-2026.pdf',
      'IECM-ACU-CG-057-2026.pdf'
    ]},
    {name:'Cómputos', docs:[
      'IECM-ACU-CG-055-2026.pdf',
      'IECM-ACU-CG-056-2026.pdf'
    ]},
    {name:'Asociaciones Políticas y Candidaturas', docs:[
      'IECM-ACU-CG-094-2026.pdf',
      'IECM-ACU-CG-090-2026.pdf',
      'IECM-ACU-CG-089-2026.pdf',
      'IECM-ACU-CG-088-2026.pdf',
      'IECM-ACU-CG-087-2026.pdf',
      'IECM-ACU-CG-058-2026.pdf',
      'IECM-ACU-CG-058-2026_ANEXO.pdf',
      'IECM-ACU-CG-054-2026.pdf',
      'IECM-ACU-CG-048-2026.pdf',
      'IECM-ACU-CG-051-2026.pdf'
    ]},
    {name:'Financiamiento y Fiscalización', docs:[
      'IECM-ACU-CG-066-2026.pdf',
      'IECM-ACU-CG-047-2026.pdf'
    ]}
  ];

  function boot(){
    if(document.querySelector('.sources-panel')) return;
    const wrap=document.querySelector('.wrap')||document.body;
    const oldFooter=wrap.querySelector('.page-footer');
    const total=groups.reduce((n,g)=>n+g.docs.length,0);
    const details=document.createElement('details');
    details.className='sources-panel';
    details.innerHTML=`
      <summary>
        <span>Fuentes consultadas · Inventario documental del proyecto</span>
        <span>${total} documentos</span>
      </summary>
      <div class="sources-body">
        <p class="sources-intro">
          Inventario consolidado del acervo documental vigente del proyecto con corte al
          <span class="source-cut">10/12/2026</span>. El listado se verificó directamente contra
          las cinco carpetas temáticas de Google Drive. Los documentos incorporados al corte vigente —incluidos IECM-ACU-CG-090/2026, 091/2026, 092/2026, 093/2026 y 094/2026— ya forman parte del acervo consolidado.
          Las cinco subcarpetas “Para actualizar” fueron revisadas y se encuentran sin documentos pendientes.
        </p>
        <div class="source-grid">
          ${groups.map(g=>`
            <section class="source-group">
              <h3>${g.name} · ${g.docs.length} documento${g.docs.length===1?'':'s'}</h3>
              <ul>${g.docs.map(d=>`<li>${d}</li>`).join('')}</ul>
              <div class="source-empty">Para actualizar: vacía al corte del 10/12/2026</div>
            </section>
          `).join('')}
        </div>
        <div class="source-total">
          <strong>Total inventariado y verificado: ${total} documentos fuente.</strong>
          Distribución: Normativa 21 · Organización Electoral 10 · Cómputos 2 ·
          Asociaciones Políticas y Candidaturas 10 · Financiamiento y Fiscalización 2.
          Este inventario, sus contadores y la relación de fuentes deberán sincronizarse
          cada vez que cambie el acervo del proyecto.
        </div>
      </div>`;
    if(oldFooter) {
      wrap.insertBefore(details,oldFooter);
      const contact=document.createElement('div');
      contact.className='footer-contact';
      contact.innerHTML='Comentarios o sugerencias: <a href="mailto:roberto.hinojosa@iecm.mx">roberto.hinojosa@iecm.mx</a>';
      oldFooter.insertAdjacentElement('beforebegin',contact);
    } else {
      wrap.appendChild(details);
      const contact=document.createElement('div');
      contact.className='footer-contact';
      contact.innerHTML='Comentarios o sugerencias: <a href="mailto:roberto.hinojosa@iecm.mx">roberto.hinojosa@iecm.mx</a>';
      wrap.appendChild(contact);
    }
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
  else boot();
})();