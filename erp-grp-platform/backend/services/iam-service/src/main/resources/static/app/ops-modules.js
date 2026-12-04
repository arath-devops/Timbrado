(() => {
  const statusMeta = (status) => {
    const map = {
      DRAFT: { label: 'Borrador', tone: 'info' },
      PENDING: { label: 'Pendiente', tone: 'high' },
      OPEN: { label: 'Abierto', tone: 'info' },
      PARTIAL: { label: 'Parcial', tone: 'med' },
      CLOSED: { label: 'Cerrado', tone: 'ok' },
      POSTED: { label: 'Contabilizado', tone: 'ok' },
      PAID: { label: 'Pagado', tone: 'ok' },
      OVERDUE: { label: 'Vencido', tone: 'high' },
      MATCHED: { label: 'Cuadrado', tone: 'ok' },
      EXCEPTION: { label: 'Excepción', tone: 'high' },
      ACTIVE: { label: 'Activo', tone: 'ok' },
      LOW: { label: 'Bajo stock', tone: 'med' },
      READY: { label: 'Listo', tone: 'ok' },
      SENT: { label: 'Enviado', tone: 'ok' },
      CANCELLED: { label: 'Cancelado', tone: 'high' },
      INFO: { label: 'Informativo', tone: 'info' },
      WARN: { label: 'Alerta', tone: 'med' }
    };
    return map[status] || { label: status || '—', tone: 'info' };
  };

  const lineCols = [
    { key: 'desc', label: 'Descripción' },
    { key: 'qty', label: 'Cant.' },
    { key: 'amount', label: 'Importe' }
  ];

  const OPS_MODULES = {
    '/inventarios': {
      eyebrow: 'Operación',
      title: 'Inventarios',
      lead: 'Entradas, existencias y salidas · carcasa del almacén.',
      newLabel: 'Nuevo movimiento',
      searchPlaceholder: 'Buscar folio, SKU o almacén…',
      note: 'La recepción contra OC y el costo promedio se conectarán al microservicio de inventarios.',
      tabs: [
        { id: 'IN', label: 'Entradas' },
        { id: 'STK', label: 'Existencias' },
        { id: 'OUT', label: 'Salidas' }
      ],
      fields: [
        { key: 'party', label: 'Almacén' },
        { key: 'org', label: 'Referencia' },
        { key: 'amount', label: 'Valor' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'in-441', tab: 'IN', folio: 'ENT-441', title: 'Recepción OC-1038', type: 'ENT',
          summary: 'Entrada parcial de empaques.', status: 'PARTIAL', date: '2026-11-12',
          party: 'CEDIS Centro', org: 'OC-1038', amount: '$18,400 MXN',
          lines: [
            { desc: 'Cinta fleje', qty: 40, amount: '$4,800' },
            { desc: 'Esquineros', qty: 200, amount: '$13,600' }
          ]
        },
        {
          id: 'in-438', tab: 'IN', folio: 'ENT-438', title: 'Devolución proveedor', type: 'ENT',
          summary: 'Devolución de material no conforme.', status: 'CLOSED', date: '2026-11-09',
          party: 'CEDIS Centro', org: 'DEV-12', amount: '$3,200 MXN',
          lines: [{ desc: 'Separador cartón', qty: 80, amount: '$3,200' }]
        },
        {
          id: 'stk-caja', tab: 'STK', folio: 'SKU-CAJA-40', title: 'Caja corrugada 40x30', type: 'SKU',
          summary: 'Existencia disponible en CEDIS.', status: 'ACTIVE', date: '2026-11-12',
          party: 'CEDIS Centro', org: 'Ubicación A-12', amount: '1,240 pza',
          lines: [
            { desc: 'Disponible', qty: 1240, amount: '—' },
            { desc: 'Reservado', qty: 80, amount: '—' },
            { desc: 'En tránsito', qty: 200, amount: '—' }
          ]
        },
        {
          id: 'stk-guante', tab: 'STK', folio: 'SKU-GNT-M', title: 'Guante nitrilo M', type: 'SKU',
          summary: 'Stock bajo · reordenar.', status: 'LOW', date: '2026-11-12',
          party: 'Taller', org: 'Ubicación T-02', amount: '18 pza',
          lines: [
            { desc: 'Disponible', qty: 18, amount: '—' },
            { desc: 'Mínimo', qty: 40, amount: '—' }
          ]
        },
        {
          id: 'out-119', tab: 'OUT', folio: 'SAL-119', title: 'Salida a producción', type: 'SAL',
          summary: 'Consumo para orden de trabajo OT-77.', status: 'CLOSED', date: '2026-11-11',
          party: 'Producción', org: 'OT-77', amount: '$6,100 MXN',
          lines: [{ desc: 'Caja corrugada 40x30', qty: 120, amount: '$6,100' }]
        }
      ]
    },
    '/ventas': {
      eyebrow: 'Operación',
      title: 'Ventas',
      lead: 'Pedidos y remisiones · carcasa comercial.',
      newLabel: 'Nuevo pedido',
      searchPlaceholder: 'Buscar folio o cliente…',
      note: 'Crédito y facturación se enlazarán con CxC y Facturación.',
      tabs: [
        { id: 'SO', label: 'Pedidos' },
        { id: 'REM', label: 'Remisiones' }
      ],
      fields: [
        { key: 'party', label: 'Cliente' },
        { key: 'org', label: 'Vendedor' },
        { key: 'amount', label: 'Monto' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'so-331', tab: 'SO', folio: 'SO-331', title: 'Pedido Distribuidora Norte', type: 'SO',
          summary: 'Cliente cerca del límite de crédito.', status: 'PENDING', date: '2026-11-12',
          party: 'Distribuidora Norte', org: 'Ana López', amount: '$96,000 MXN',
          bandejaTaskId: 't-credit-331',
          lines: [
            { desc: 'Producto A caja', qty: 40, amount: '$64,000' },
            { desc: 'Producto B caja', qty: 20, amount: '$32,000' }
          ]
        },
        {
          id: 'so-328', tab: 'SO', folio: 'SO-328', title: 'Pedido Retail Sur', type: 'SO',
          summary: 'Pedido confirmado · surtido parcial.', status: 'PARTIAL', date: '2026-11-10',
          party: 'Retail Sur SA', org: 'Carlos Ruiz', amount: '$54,500 MXN',
          lines: [
            { desc: 'Kit promocional', qty: 100, amount: '$40,000' },
            { desc: 'Display piso', qty: 10, amount: '$14,500' }
          ]
        },
        {
          id: 'rem-88', tab: 'REM', folio: 'REM-88', title: 'Remisión SO-328', type: 'REM',
          summary: 'Primera entrega a Retail Sur.', status: 'SENT', date: '2026-11-11',
          party: 'Retail Sur SA', org: 'CEDIS Centro', amount: '$28,000 MXN',
          lines: [{ desc: 'Kit promocional', qty: 70, amount: '$28,000' }]
        }
      ]
    },
    '/cxp': {
      eyebrow: 'Finanzas',
      title: 'Cuentas por pagar',
      lead: 'Facturas proveedor y propuestas de pago · carcasa CxP.',
      newLabel: 'Registrar factura',
      searchPlaceholder: 'Buscar folio o proveedor…',
      note: 'El 3-way match y la propuesta a tesorería se conectarán al servicio de AP.',
      tabs: [
        { id: 'INV', label: 'Facturas' },
        { id: 'PROP', label: 'Propuestas de pago' }
      ],
      fields: [
        { key: 'party', label: 'Proveedor' },
        { key: 'org', label: 'Referencia' },
        { key: 'amount', label: 'Monto' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'fp-889', tab: 'INV', folio: 'FP-889', title: 'Factura ACME Aceros', type: 'FP',
          summary: 'Excepción de match de precio vs OC-1042.', status: 'EXCEPTION', date: '2026-11-11',
          party: 'ACME Aceros SA', org: 'OC-1042', amount: '$252,400 MXN',
          bandejaTaskId: 't-match-889',
          lines: [
            { desc: 'Placa 1/2" ASTM A36', qty: 12, amount: '$184,000' },
            { desc: 'Corte y embalaje', qty: 1, amount: '$68,400' }
          ]
        },
        {
          id: 'fp-881', tab: 'INV', folio: 'FP-881', title: 'Factura Empaques del Norte', type: 'FP',
          summary: 'Match OK · lista para propuesta.', status: 'MATCHED', date: '2026-11-08',
          party: 'Empaques del Norte', org: 'OC-1038', amount: '$18,400 MXN',
          lines: [{ desc: 'Recepción ENT-441', qty: 1, amount: '$18,400' }]
        },
        {
          id: 'pp-44', tab: 'PROP', folio: 'PP-44', title: 'Propuesta semana 45', type: 'PP',
          summary: 'Lote de pagos a proveedores locales.', status: 'PENDING', date: '2026-11-12',
          party: 'Varios', org: 'Tesorería', amount: '$182,000 MXN',
          lines: [
            { desc: 'FP-881 Empaques', qty: 1, amount: '$18,400' },
            { desc: 'FP-870 Metrología', qty: 1, amount: '$15,600' },
            { desc: 'FP-865 Servicios', qty: 1, amount: '$148,000' }
          ]
        }
      ]
    },
    '/facturacion': {
      eyebrow: 'Finanzas',
      title: 'Facturación',
      lead: 'CFDI y notas de crédito · carcasa de timbrado.',
      newLabel: 'Nueva factura',
      searchPlaceholder: 'Buscar UUID, folio o cliente…',
      note: 'El timbrado real y el XML/PDF se enlazarán al servicio de facturación.',
      tabs: [
        { id: 'CFDI', label: 'CFDI' },
        { id: 'NC', label: 'Notas de crédito' }
      ],
      fields: [
        { key: 'party', label: 'Receptor' },
        { key: 'org', label: 'UUID / ref.' },
        { key: 'amount', label: 'Total' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'f-2201', tab: 'CFDI', folio: 'F-2201', title: 'Factura SO-328', type: 'I',
          summary: 'Ingreso timbrado · uso G01.', status: 'SENT', date: '2026-11-11',
          party: 'Retail Sur SA', org: 'UUID · a1b2…9f', amount: '$28,000 MXN',
          lines: [{ desc: 'Kit promocional', qty: 70, amount: '$28,000' }]
        },
        {
          id: 'f-2198', tab: 'CFDI', folio: 'F-2198', title: 'Factura SO-320', type: 'I',
          summary: 'Borrador previo a timbrar.', status: 'DRAFT', date: '2026-11-10',
          party: 'Comercial del Valle', org: 'Pendiente UUID', amount: '$41,800 MXN',
          lines: [
            { desc: 'Producto C', qty: 15, amount: '$30,000' },
            { desc: 'Flete', qty: 1, amount: '$11,800' }
          ]
        },
        {
          id: 'nc-14', tab: 'NC', folio: 'NC-14', title: 'Nota crédito F-2180', type: 'E',
          summary: 'Devolución parcial de mercancía.', status: 'SENT', date: '2026-11-07',
          party: 'Distribuidora Norte', org: 'Relaciona F-2180', amount: '$4,600 MXN',
          lines: [{ desc: 'Devolución Producto A', qty: 2, amount: '$4,600' }]
        }
      ]
    },
    '/cxc': {
      eyebrow: 'Finanzas',
      title: 'Cuentas por cobrar',
      lead: 'Cartera de clientes y cobros · carcasa CxC.',
      newLabel: 'Registrar cobro',
      searchPlaceholder: 'Buscar cliente o folio…',
      note: 'Antigüedad de saldos y aplicación de cobros contra CFDI vendrán del servicio AR.',
      tabs: [
        { id: 'AR', label: 'Cartera' },
        { id: 'COB', label: 'Cobros' }
      ],
      fields: [
        { key: 'party', label: 'Cliente' },
        { key: 'org', label: 'Documento' },
        { key: 'amount', label: 'Saldo / monto' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'ar-norte', tab: 'AR', folio: 'CXC-DN', title: 'Distribuidora Norte', type: 'CXC',
          summary: 'Saldo vencido sobre facturas abiertas.', status: 'OVERDUE', date: '2026-11-01',
          party: 'Distribuidora Norte', org: 'F-2180 · F-2190', amount: '$96,000 MXN',
          lines: [
            { desc: 'F-2180 (vencida)', qty: 1, amount: '$52,000' },
            { desc: 'F-2190', qty: 1, amount: '$44,000' }
          ]
        },
        {
          id: 'ar-sur', tab: 'AR', folio: 'CXC-RS', title: 'Retail Sur SA', type: 'CXC',
          summary: 'Cartera al corriente.', status: 'OPEN', date: '2026-11-11',
          party: 'Retail Sur SA', org: 'F-2201', amount: '$28,000 MXN',
          lines: [{ desc: 'F-2201', qty: 1, amount: '$28,000' }]
        },
        {
          id: 'cob-55', tab: 'COB', folio: 'COB-55', title: 'Cobro transferencia', type: 'COB',
          summary: 'Aplicado a F-2175.', status: 'CLOSED', date: '2026-11-09',
          party: 'Comercial del Valle', org: 'F-2175', amount: '$22,300 MXN',
          lines: [{ desc: 'SPEI Banorte', qty: 1, amount: '$22,300' }]
        }
      ]
    },
    '/contabilidad': {
      eyebrow: 'Finanzas',
      title: 'Contabilidad',
      lead: 'Pólizas y asientos · carcasa del libro diario.',
      newLabel: 'Nueva póliza',
      searchPlaceholder: 'Buscar póliza o cuenta…',
      note: 'El mayor y la balanza se alimentarán desde el servicio de contabilidad.',
      tabs: [
        { id: 'POL', label: 'Pólizas' },
        { id: 'ASI', label: 'Asientos recientes' }
      ],
      fields: [
        { key: 'party', label: 'Tipo' },
        { key: 'org', label: 'Periodo' },
        { key: 'amount', label: 'Movimiento' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'pol-901', tab: 'POL', folio: 'POL-901', title: 'Diario compras noviembre', type: 'POL',
          summary: 'Provisión de facturas CxP.', status: 'POSTED', date: '2026-11-11',
          party: 'Diario', org: '2026-11', amount: 'Debe/Haber $270k',
          lines: [
            { desc: '5100 Gastos compras', qty: 1, amount: 'D $270,000' },
            { desc: '2100 Proveedores', qty: 1, amount: 'H $270,000' }
          ]
        },
        {
          id: 'pol-898', tab: 'POL', folio: 'POL-898', title: 'Ingresos facturación', type: 'POL',
          summary: 'Reconocimiento de ingreso F-2201.', status: 'DRAFT', date: '2026-11-11',
          party: 'Ingresos', org: '2026-11', amount: 'Debe/Haber $28k',
          lines: [
            { desc: '1200 Clientes', qty: 1, amount: 'D $28,000' },
            { desc: '4100 Ventas', qty: 1, amount: 'H $28,000' }
          ]
        },
        {
          id: 'asi-12', tab: 'ASI', folio: 'ASI-12', title: 'Asiento tesorería PT-77', type: 'ASI',
          summary: 'Pago proveedor registrado.', status: 'POSTED', date: '2026-11-10',
          party: 'Egreso', org: '2026-11', amount: '$77,000 MXN',
          lines: [
            { desc: '2100 Proveedores', qty: 1, amount: 'D $77,000' },
            { desc: '1105 Bancos', qty: 1, amount: 'H $77,000' }
          ]
        }
      ]
    },
    '/tesoreria': {
      eyebrow: 'Finanzas',
      title: 'Tesorería',
      lead: 'Pagos y conciliación bancaria · carcasa de efectivo.',
      newLabel: 'Nuevo pago',
      searchPlaceholder: 'Buscar pago o cuenta…',
      note: 'La dispersión bancaria y la conciliación automática vendrán del servicio de tesorería.',
      tabs: [
        { id: 'PAY', label: 'Pagos' },
        { id: 'CON', label: 'Conciliación' }
      ],
      fields: [
        { key: 'party', label: 'Beneficiario / banco' },
        { key: 'org', label: 'Cuenta' },
        { key: 'amount', label: 'Monto' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'pt-77', tab: 'PAY', folio: 'PT-77', title: 'Pago sobre umbral', type: 'PT',
          summary: 'Requiere doble control en bandeja.', status: 'PENDING', date: '2026-11-12',
          party: 'Servicios Industriales', org: 'BBVA · ****4521', amount: '$148,000 MXN',
          bandejaTaskId: 't-pay-77',
          lines: [{ desc: 'PP-44 / FP-865', qty: 1, amount: '$148,000' }]
        },
        {
          id: 'pt-74', tab: 'PAY', folio: 'PT-74', title: 'Pago Empaques', type: 'PT',
          summary: 'Dispersionada · confirmada.', status: 'PAID', date: '2026-11-09',
          party: 'Empaques del Norte', org: 'BBVA · ****4521', amount: '$18,400 MXN',
          lines: [{ desc: 'FP-881', qty: 1, amount: '$18,400' }]
        },
        {
          id: 'con-11', tab: 'CON', folio: 'CON-11', title: 'Conciliación BBVA nov', type: 'CON',
          summary: '3 movimientos sin conciliar.', status: 'PARTIAL', date: '2026-11-12',
          party: 'BBVA Empresarial', org: '****4521', amount: 'Saldo $1.2M',
          lines: [
            { desc: 'SPEI salida PT-74', qty: 1, amount: 'Cuadrado' },
            { desc: 'Comisión banca', qty: 1, amount: 'Pendiente' },
            { desc: 'Depósito cliente', qty: 1, amount: 'Pendiente' }
          ]
        }
      ]
    },
    '/documentos': {
      eyebrow: 'Plataforma',
      title: 'Documentos',
      lead: 'Expediente digital de transacciones · carcasa documental.',
      newLabel: 'Subir documento',
      searchPlaceholder: 'Buscar folio o tipo…',
      note: 'El almacenamiento y el OCR se conectarán al document-service.',
      tabs: [
        { id: 'EXP', label: 'Expedientes' },
        { id: 'ADJ', label: 'Adjuntos recientes' }
      ],
      fields: [
        { key: 'party', label: 'Origen' },
        { key: 'org', label: 'Tipo' },
        { key: 'amount', label: 'Archivos' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'exp-oc1042', tab: 'EXP', folio: 'EXP-OC-1042', title: 'Expediente OC-1042', type: 'EXP',
          summary: 'Cotización, OC y factura proveedor.', status: 'OPEN', date: '2026-11-11',
          party: 'Compras', org: 'OC / FACT', amount: '3 archivos',
          lines: [
            { desc: 'Cotización C-991.pdf', qty: 1, amount: 'PDF' },
            { desc: 'OC-1042.pdf', qty: 1, amount: 'PDF' },
            { desc: 'FP-889.xml', qty: 1, amount: 'XML' }
          ]
        },
        {
          id: 'adj-91', tab: 'ADJ', folio: 'DOC-91', title: 'XML CFDI F-2201', type: 'XML',
          summary: 'Comprobante timbrado almacenado.', status: 'READY', date: '2026-11-11',
          party: 'Facturación', org: 'CFDI_XML', amount: '1 archivo',
          lines: [{ desc: 'F-2201.xml', qty: 1, amount: '12 KB' }]
        }
      ]
    },
    '/auditoria': {
      eyebrow: 'Plataforma',
      title: 'Auditoría',
      lead: 'Eventos de seguridad y cambios · carcasa de bitácora global.',
      newLabel: 'Exportar',
      searchPlaceholder: 'Buscar actor, entidad o acción…',
      note: 'Solo lectura para admin · alimentará el audit-service.',
      primaryAction: 'export',
      tabs: [
        { id: 'SEC', label: 'Seguridad' },
        { id: 'DATA', label: 'Datos' }
      ],
      fields: [
        { key: 'party', label: 'Actor' },
        { key: 'org', label: 'Entidad' },
        { key: 'amount', label: 'Resultado' },
        { key: 'date', label: 'Fecha' }
      ],
      items: [
        {
          id: 'aud-1', tab: 'SEC', folio: 'AUD-1001', title: 'Inicio de sesión', type: 'SEC',
          summary: 'Acceso exitoso admin.acme.', status: 'INFO', date: '2026-11-12',
          party: 'admin.acme', org: 'IAM / sesión', amount: 'OK',
          lines: [{ desc: 'IP demo local', qty: 1, amount: 'web' }]
        },
        {
          id: 'aud-2', tab: 'SEC', folio: 'AUD-1002', title: 'Restablecimiento de contraseña', type: 'SEC',
          summary: 'Reset de cxp.acme por administrador.', status: 'WARN', date: '2026-11-12',
          party: 'admin.acme', org: 'IAM / usuario', amount: 'OK',
          lines: [{ desc: 'Usuario objetivo: cxp.acme', qty: 1, amount: 'reset' }]
        },
        {
          id: 'aud-3', tab: 'DATA', folio: 'AUD-1003', title: 'Cambio matriz de módulos', type: 'DATA',
          summary: 'Actualizó permisos del rol Compras.', status: 'INFO', date: '2026-11-11',
          party: 'admin.acme', org: 'IAM / rol BUY', amount: 'OK',
          lines: [{ desc: 'Agregó core.report', qty: 1, amount: 'diff' }]
        }
      ]
    },
    '/reportes': {
      eyebrow: 'Plataforma',
      title: 'Reportes',
      lead: 'Reportes operativos y financieros · carcasa de consulta.',
      newLabel: 'Programar',
      searchPlaceholder: 'Buscar reporte…',
      note: 'La ejecución real y exportación CSV/PDF se conectarán al report-service.',
      primaryAction: 'run',
      tabs: [
        { id: 'OPS', label: 'Operación' },
        { id: 'FIN', label: 'Finanzas' }
      ],
      fields: [
        { key: 'party', label: 'Dueño' },
        { key: 'org', label: 'Frecuencia' },
        { key: 'amount', label: 'Última corrida' },
        { key: 'date', label: 'Actualizado' }
      ],
      items: [
        {
          id: 'rep-oc', tab: 'OPS', folio: 'RPT-OC-ABIERTAS', title: 'OC abiertas por comprador', type: 'RPT',
          summary: 'Pendiente de recepción y monto comprometido.', status: 'READY', date: '2026-11-12',
          party: 'Compras', org: 'Diario', amount: 'Hoy 08:00',
          lines: [
            { desc: 'Parámetro: empresa', qty: 1, amount: 'ACME' },
            { desc: 'Formato', qty: 1, amount: 'XLSX' }
          ]
        },
        {
          id: 'rep-stock', tab: 'OPS', folio: 'RPT-STOCK-MIN', title: 'Stock bajo mínimo', type: 'RPT',
          summary: 'SKUs por debajo del punto de reorden.', status: 'READY', date: '2026-11-12',
          party: 'Inventarios', org: 'Diario', amount: 'Hoy 07:30',
          lines: [{ desc: 'Formato', qty: 1, amount: 'PDF' }]
        },
        {
          id: 'rep-cxp', tab: 'FIN', folio: 'RPT-CXP-VENCER', title: 'CxP por vencer 7 días', type: 'RPT',
          summary: 'Facturas a pagar en la próxima semana.', status: 'READY', date: '2026-11-11',
          party: 'Finanzas', org: 'Semanal', amount: 'Ayer 18:00',
          lines: [{ desc: 'Formato', qty: 1, amount: 'XLSX' }]
        },
        {
          id: 'rep-cash', tab: 'FIN', folio: 'RPT-CASH-POS', title: 'Posición de efectivo', type: 'RPT',
          summary: 'Saldos bancarios consolidados.', status: 'DRAFT', date: '2026-11-10',
          party: 'Tesorería', org: 'Diario', amount: 'No corrido',
          lines: [{ desc: 'Formato', qty: 1, amount: 'PDF' }]
        }
      ]
    }
  };

  const api = {
    routes: () => Object.keys(OPS_MODULES),
    get: (route) => OPS_MODULES[route] || null,
    statusMeta,
    lineCols
  };

  window.ErpOpsModules = api;
})();
